<div align="center">
<h1>Wound Healing Prediction</h1>

<a href="https://richmondsin.github.io/Wound-Healing-Prediction/"><img src="assets/wound_healing_cover.gif" alt="From the first visit, the model predicts healing within 1, 3 and 6 months, with AUC 0.80, 0.74 and 0.70" width="100%"></a>

<h2>Machine Learning for Prognostication: Harnessing Chronic Wound Registry Data for Predicting Wound Healing Outcomes</h2>

[Richmond J. X. Sin](https://richmondsin.github.io/)<sup>1,4</sup>,
Ruchir Srivastava<sup>1,2</sup>,
Ee Ping Ong<sup>1,2</sup>,
David Y. Y. Tan<sup>3</sup>,
Jingxian Zhang<sup>3</sup>,
Kyaw Kyar Toe<sup>1,2</sup>,
Priya Bishnoi<sup>2</sup>,
Yi Zhen Ng<sup>2</sup>,
Rosa Q. Y. So<sup>1,2,4</sup>

<sup>1</sup>Institute for Infocomm Research, A\*STAR &nbsp;&nbsp; <sup>2</sup>Skin Research Institute of Singapore, A\*STAR<br>
<sup>3</sup>Diagnostics Development Hub, A\*STAR &nbsp;&nbsp; <sup>4</sup>National University of Singapore

[![Website](https://img.shields.io/badge/Website-Wound%20Healing%20Prediction-0f766e)](https://richmondsin.github.io/Wound-Healing-Prediction/)
[![IEEE Xplore](https://img.shields.io/badge/IEEE%20Xplore-RAAI%202024-00629b)](https://ieeexplore.ieee.org/document/10949549/)

</div>

This repository hosts the project page of the paper, published at RAAI 2024.

> [!NOTE]
> The research code and data are not released. This repository contains only the project page and its media.

Chronic wounds can lead to amputations that earlier treatment might have avoided. We train a gradient boosting model on a
chronic wound registry to predict, from a patient's first visit, whether a wound will heal within 1, 3 or 6 months.

## 📊 Results

| Healed within | First visit only (AUC) | First visit and one month of data (AUC) |
|---|---|---|
| 1 month | 0.80 | |
| 3 months | 0.74 | 0.76 |
| 6 months | 0.70 | 0.73 |

## 🧠 Method

1. **Data preparation**: remove columns with more than 95% missing values, impute the rest with MICE, scale the features to the
   range from 0 to 1, and balance the classes by downsampling.
2. **Classification and tuning**: compare Gradient Boosting, CatBoost, LightGBM, XGBoost and logistic regression with
   stratified 10-fold cross-validation, and tune them with Optuna.

## 📝 Citation

```bibtex
@inproceedings{sin2024wound,
  title     = {Machine Learning for Prognostication: Harnessing Chronic Wound Registry Data for Predicting Wound Healing Outcomes},
  author    = {Sin, Richmond J. X. and Srivastava, Ruchir and Ong, Ee Ping and Tan, David Y. Y. and Zhang, Jingxian and Toe, Kyaw Kyar and Bishnoi, Priya and Ng, Yi Zhen and So, Rosa Q. Y.},
  booktitle = {2024 4th International Conference on Robotics, Automation and Artificial Intelligence (RAAI)},
  pages     = {345--350},
  year      = {2024},
  publisher = {IEEE},
  doi       = {10.1109/RAAI64504.2024.10949549}
}
```

This study is not medical advice, and the model is not offered here as a clinical tool.
