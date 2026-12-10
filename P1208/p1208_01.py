import sklearn
import tensorflow as tf
import matplotlib.pyplot as plt
import numpy as np
from sklearn.model_selection import cross_validate
from sklearn.linear_model import SGDClassifier
from tensorflow import keras
from sklearn.model_selection import train_test_split

# print("1. 실행 시작", flush=True)
# print("2. TensorFlow 불러오기 완료", flush=True)

(train_data, train_label), (test_data, test_label) = keras.datasets.fashion_mnist.load_data()

# print("3. 데이터 준비 완료", train_data.shape, flush=True)
# print(train_data[0, 14])  # 첫 번째 사진의 가운데 한 줄에 있는 픽셀값


# print(len(train_data))

# 머신러닝 로지스틸 회귀모델 등
# 딥러닝 사진, 음성 등 비정형 데이터분석

# print(train_data.shape)
# print(test_data.shape)

# 이미지 출력
fig,axs = plt.subplots(1,10,figsize=(10,10))
for i in range(10):
    axs[i].imshow(train_data[i],cmap='gray_r')      #_r은 반전
    axs[i].axis('off')
plt.show()

# 결과값 출력
print(train_data[i] for i in range(10))
print(train_label[i] for i in range(10))


# 결과값
for i in range(10):
    print(train_data[i], end=' ')



# 픽셀값을 0~255에서 0~1로 변환
train_scaled = train_data.astype("float32") / 255.0

# 학습용 80%, 검증용 20%로 분리
train_scaled, val_scaled, train_label, val_label = train_test_split(
    train_scaled, train_label, test_size=0.2, random_state=4
)

print("학습 데이터:", train_scaled.shape)  # (48000, 28, 28)
print("검증 데이터:", val_scaled.shape)    # (12000, 28, 28)


###############################################
# 딥러닝


model = keras.Sequential([
    keras.Input(shape=(28, 28)),                  # 사진 한 장의 모양
    keras.layers.Flatten(),                       # (28, 28) → (784,)
    keras.layers.Dense(10, activation="softmax")  # 의류 10종의 예측 확률
])

model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

model.fit(
    train_scaled, train_label,
    epochs=5,
    validation_data=(val_scaled, val_label)
)

loss, accuracy = model.evaluate(val_scaled, val_label, verbose=0)
print(f"검증 손실: {loss:.4f}, 검증 정확도: {accuracy:.2%}")