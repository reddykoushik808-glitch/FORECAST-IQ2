# random_forest.py
# FINAL VERSION
# Returns forest model (4 trees)

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score


def run_forest(df, feature_cols, y_col):

    X = df[feature_cols]
    y = df[y_col]

    model = RandomForestRegressor(
        n_estimators=120,
        max_depth=16,
        min_samples_split=2,
        min_samples_leaf=1,
        max_features="sqrt",
        n_jobs=-1,
        random_state=42
    )

    model.fit(X, y)

    graph_y = model.predict(X)

    future_point = X.mean().to_frame().T
    pred = model.predict(future_point)[0]

    score = r2_score(y, graph_y)

    return pred, score, graph_y, model
