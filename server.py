# server.py
# FINAL OPTIMIZED VERSION (Port 1113 Updated)

from flask import Flask, render_template, request
import pandas as pd
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from sklearn.tree import plot_tree

from linear_regression import run_linear
from decision_tree import run_tree
from random_forest import run_forest
from gemini_helper import suggest_columns, explain_result

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
STATIC_FOLDER = "static"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

df = None


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/upload", methods=["POST"])
def upload():

    global df

    if "file" not in request.files:
        return "No file selected."

    file = request.files["file"]

    if file.filename == "":
        return "Please choose file."

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    try:
        if file.filename.lower().endswith(".csv"):
            df = pd.read_csv(filepath)

        elif file.filename.lower().endswith(".xlsx"):
            df = pd.read_excel(filepath)

        else:
            return "Only CSV / Excel files supported."

    except Exception as e:
        return f"File Read Error: {e}"

    columns = df.columns.tolist()

    suggestions = suggest_columns(columns)
    preview_rows = df.head(180).to_dict(orient="records")

    return render_template(
        "dashboard.html",
        cols=columns,
        suggestions=suggestions,
        preview_rows=preview_rows
    )


# ---------------------------------------------------
# PREDICT
# ---------------------------------------------------
@app.route("/predict", methods=["POST"])
def predict():

    global df

    if df is None:
        return "Upload dataset first."

    model_name = request.form.get("model")
    if not model_name:
        return "Missing model."

    x_col = request.form.get("x_col")
    y_col = request.form.get("y_col")
    if model_name != "Linear Regression":
        y_col = request.form.get("y_col_smart")

    if not y_col:
        return "Missing input values."

    try:

        if model_name == "Linear Regression":
            if not x_col:
                return "Missing input values."
            df[x_col] = pd.to_numeric(df[x_col], errors="coerce")
            df[y_col] = pd.to_numeric(df[y_col], errors="coerce")
            clean_df = df[[x_col, y_col]].dropna()
            feature_cols = [x_col]
        else:
            numeric_df = df.copy()
            for col in numeric_df.columns:
                numeric_df[col] = pd.to_numeric(numeric_df[col], errors="coerce")
            numeric_cols = [c for c in numeric_df.columns if c != y_col]
            feature_cols = [c for c in numeric_cols if numeric_df[c].notna().sum() >= 5]
            if not feature_cols:
                return "No usable numeric input columns found for tree/forest."
            clean_df = numeric_df[feature_cols + [y_col]].dropna()
            if feature_cols:
                x_col = feature_cols[0]

        if len(clean_df) < 5:
            return "Not enough numeric rows."

        # -----------------------------------------
        # Run Models
        # -----------------------------------------
        if model_name == "Linear Regression":

            pred, score, graph_y = run_linear(
                clean_df,
                x_col,
                y_col
            )
            model = None

        elif model_name == "Decision Tree":

            pred, score, graph_y, model = run_tree(
                clean_df,
                feature_cols,
                y_col
            )

        elif model_name == "Random Forest":

            pred, score, graph_y, model = run_forest(
                clean_df,
                feature_cols,
                y_col
            )

        else:
            return "Invalid model selected."

        # -----------------------------------------
        # Create Primary Model Graph
        # -----------------------------------------
        os.makedirs(STATIC_FOLDER, exist_ok=True)

        chart_path = os.path.join(STATIC_FOLDER, "chart.png")
        line_chart_path = os.path.join(STATIC_FOLDER, "line_chart.png")
        bar_chart_path = os.path.join(STATIC_FOLDER, "bar_chart.png")

        X = clean_df[x_col].values
        Y = clean_df[y_col].values

        plt.figure(figsize=(12, 6))

        # Linear Regression
        if model_name == "Linear Regression":

            order = np.argsort(X)

            plt.scatter(X, Y, color="blue", alpha=0.6, label="Actual")

            plt.plot(
                X[order],
                np.array(graph_y)[order],
                color="red",
                linewidth=2,
                label="Regression Line"
            )

            plt.title("Linear Regression")
            plt.xlabel(x_col)
            plt.ylabel(y_col)
            plt.legend()

        # Decision Tree
        elif model_name == "Decision Tree":

            plt.clf()
            plt.figure(figsize=(16, 8))

            plot_tree(
                model,
                feature_names=feature_cols,
                filled=True,
                rounded=True,
                fontsize=8,
                max_depth=3
            )

            plt.title("Decision Tree Visualization")

        # Random Forest
        else:

            plt.clf()

            fig, axes = plt.subplots(2, 2, figsize=(18, 10))
            axes = axes.flatten()

            trees_to_plot = min(4, len(model.estimators_))
            for i in range(trees_to_plot):

                plot_tree(
                    model.estimators_[i],
                    feature_names=feature_cols,
                    filled=True,
                    rounded=True,
                    fontsize=6,
                    max_depth=3,
                    ax=axes[i]
                )

                axes[i].set_title(f"Tree {i+1}")

            for i in range(trees_to_plot, 4):
                axes[i].axis("off")

            plt.suptitle(
                "Random Forest Visualization",
                fontsize=16,
                fontweight="bold"
            )

        plt.tight_layout()
        plt.savefig(chart_path)
        plt.close()

        # -----------------------------------------
        # Create Line + Bar Charts for analysis
        # -----------------------------------------
        trend_df = pd.DataFrame(
            {
                x_col: clean_df[x_col].values,
                "actual": clean_df[y_col].values,
                "predicted": np.array(graph_y)
            }
        )

        trend_df = trend_df.sort_values(by=x_col)
        grouped = trend_df.groupby(x_col, as_index=False).mean(numeric_only=True)

        future_x = grouped[x_col].max() + 1
        model_curve_x = np.append(grouped[x_col].values, future_x)
        model_curve_y = np.append(grouped["predicted"].values, pred)

        plt.figure(figsize=(12, 6))
        plt.plot(grouped[x_col], grouped["actual"], marker="o", linewidth=2, label="Actual Average")
        plt.plot(model_curve_x, model_curve_y, marker="o", linewidth=2, linestyle="--", label="Predicted Trend")
        plt.title("Future Trend Analysis (Line Chart)")
        plt.xlabel(x_col)
        plt.ylabel(y_col)
        plt.legend()
        plt.grid(alpha=0.25)
        plt.tight_layout()
        plt.savefig(line_chart_path)
        plt.close()

        top_grouped = grouped.tail(12)
        labels = top_grouped[x_col].astype(str).tolist()

        plt.figure(figsize=(12, 6))
        x_pos = np.arange(len(top_grouped))
        width = 0.38
        plt.bar(x_pos - width / 2, top_grouped["actual"], width=width, label="Actual", color="#F4A460")
        plt.bar(x_pos + width / 2, top_grouped["predicted"], width=width, label="Predicted", color="#A0522D")
        plt.xticks(x_pos, labels, rotation=35, ha="right")
        plt.title("Actual vs Predicted Comparison (Bar Chart)")
        plt.xlabel(x_col)
        plt.ylabel(y_col)
        plt.legend()
        plt.tight_layout()
        plt.savefig(bar_chart_path)
        plt.close()

        # -----------------------------------------
        # AI Insights
        # -----------------------------------------
        score_percent = max(0.0, float(score)) * 100.0

        insight = explain_result(
            model_name,
            x_col,
            y_col,
            pred,
            score_percent
        )

        return render_template(
            "result.html",
            pred=round(float(pred), 2),
            score=round(score_percent, 2),
            model=model_name,
            chart="chart.png",
            line_chart="line_chart.png",
            bar_chart="bar_chart.png",
            insight=insight
        )

    except Exception as e:
        return f"Prediction Error: {e}"


# ---------------------------------------------------
# RUN APP
# ---------------------------------------------------
if __name__ == "__main__":

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    os.makedirs(STATIC_FOLDER, exist_ok=True)

    app.run(debug=True, port=1113, use_reloader=False)
