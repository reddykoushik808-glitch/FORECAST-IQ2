# decision_tree.py
# FINAL VERSION
# Returns actual tree model

from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import r2_score


def run_tree(df, feature_cols, y_col):

    X = df[feature_cols]
    y = df[y_col]

    model = DecisionTreeRegressor(
        max_depth=12,
        min_samples_split=2,
        min_samples_leaf=1,
        random_state=42
    )

    model.fit(X, y)

    graph_y = model.predict(X)

    future_point = X.mean().to_frame().T
    pred = model.predict(future_point)[0]

    score = r2_score(y, graph_y)

    return pred, score, graph_y, model
