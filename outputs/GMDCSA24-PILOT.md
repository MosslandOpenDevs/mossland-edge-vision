# 실제 클립 파일럿 · 2026-12-10

## English

The table reports frame / temporal fall flags (total samples) for a staged fall, sitting and picking up then sitting, in that order. Rows cover clean 23 and 5 FPS, bottom 20% joint removal at 23 FPS, then bottom 20% RGB masking with new pose extraction at 23 and 5 FPS. One GMDCSA-24 participant, no kneeling. Exclude this participant from external testing. CAUCAFall downloads returned HTTP 403.

Clean first flags appeared at approximately 2.30 and 2.70 s using mean FPS. Temporal flags disappeared on both daily activities and on the RGB-masked fall. Fall abstentions increased from 62 to 80 of 135. Joint removal caused 165 abstentions on the pickup clip, while RGB masking left 14 frame-rule flags. Event precision, recall and onset delay remain unknown. Verify hashes below. Run `research/extract_pose.py INPUT OUTPUT` with and without `--mask-bottom .2`, then `node research/pilot.cjs POSE_JSON...`.

## 日本語

下表は演技による転倒、着座、物を拾って着座の順に瞬間／時系列の転倒判定数（総数）を示します。行は元の 23・5 FPS、下部 20% の関節除去 23 FPS、下部 20% の RGB 遮蔽後に再推論した 23・5 FPS です。GMDCSA-24 の 1 人のみで、膝をつく動作は含みません。外部評価からこの人を除外します。CAUCAFall は HTTP 403 で取得できませんでした。

平均 FPS で近似した初回表示は約 2.30 秒と 2.70 秒です。時系列では日常動作 2 件と RGB 遮蔽後の転倒で表示が消えました。転倒の保留は 135 件中 62 から 80 に増えました。拾う動画では関節除去で全 165 件が保留、RGB 遮蔽で瞬間判定が 14 件残りました。イベント適合率、再現率、開始からの遅延は未測定です。下のハッシュを確認し、`research/extract_pose.py INPUT OUTPUT` を `--mask-bottom .2` の有無で実行後、`node research/pilot.cjs POSE_JSON...` で集計します。

## 한국어

GMDCSA-24 v2.0의 한 대상자에서 연출된 낙상, 앉기, 물건 줍기 후 앉기 각 1개를 골랐다. RTMPose-s로 포즈를 추출한 뒤 v0.2 웹 데모와 같은 규칙을 실행했다. 공식 CSV는 이 대상자의 클립 설명을 제공하므로 아래 수치는 프레임 판정 개수와 첫 판정 시각이다. 정답 시작 시각 기준 탐지 지연, 이벤트 정밀도·재현율, 학습 모델 성능은 측정 범위 밖이다.

## 실제 영상에서 확인한 차이

아래 각 셀은 **순간 / 시계열** 규칙이 `쓰러짐`으로 표시한 샘플 수다. 분모는 클립별로 다르다.

| 입력 조건 | 낙상 | 앉기 | 줍기 후 앉기 |
| --- | ---: | ---: | ---: |
| 23 FPS, 원본 포즈 | 79 / 11 (135) | 2 / 0 (146) | 14 / 0 (165) |
| 5 FPS, 원본 포즈 | 17 / 3 (30) | 1 / 0 (32) | 3 / 0 (36) |
| 23 FPS, 하단 20% 관절 마스크 | 3 / 0 (135) | 0 / 0 (146) | 0 / 0 (165) |
| 23 FPS, 하단 20% RGB 가림 후 포즈 재추출 | 8 / 0 (135) | 0 / 0 (146) | 14 / 0 (165) |
| 5 FPS, 하단 20% RGB 가림 후 포즈 재추출 | 0 / 0 (30) | 0 / 0 (32) | 3 / 0 (36) |

- 깨끗한 입력에서 두 일상동작의 낙상 오탐 표시는 시계열 규칙에서 사라졌다. 낙상 클립의 첫 판정은 순간 2.30초, 시계열 2.70초였다. 약 0.39초는 **두 규칙의 첫 표시 차이**다. 원본이 가변 FPS여서 재생 시각은 평균 FPS로 근사했다.
- 낙상 클립에서 시계열 규칙의 보류는 깨끗한 23 FPS에서 62/135, RGB 가림 뒤에는 80/135였다. RGB 가림에서는 23 FPS와 5 FPS 모두 시계열 낙상 표시가 사라졌다.
- 줍기 후 앉기에서 하단 관절 마스크는 양쪽 규칙을 165/165 샘플에서 보류시켰다. 동일 높이를 RGB에서 가린 뒤 추론하면 순간 규칙의 낙상 오탐이 14개 남았다. 합성 관절 제거와 영상 가림 후 재추론을 각각 측정해야 하는 이유다.

## 범위와 재현

대상자 1명만 사용했으며 무릎 꿇기 클립은 포함하지 않았다. 이 대상자는 이미 검토했으므로 이후 GMDCSA-24 잠금 평가에서 제외한다. CAUCAFall v5는 대상자 1의 네 행동 AVI 메타데이터까지 확인했으나 Mendeley 영상 다운로드가 403으로 차단됐다. GMDCSA-24 파일럿으로 대체했고 CAUCAFall 평가 결과는 없다.

[GMDCSA-24 v2.0 고정 Git 커밋](https://github.com/ekramalam/GMDCSA24-A-Dataset-for-Human-Fall-Detection-in-Videos/tree/d3edb5d8d5c1d047270c11139396796469d08fbc) · [원본 보존 레코드 및 CC BY 4.0](https://zenodo.org/records/12921216) · [CAUCAFall v5](https://data.mendeley.com/datasets/7w7fccy7ky/5)

| v2.0 원본 경로 | SHA-256 |
| --- | --- |
| Subject 1/Fall/05.mp4 | `1aad4e2ee93b5498283fdc4a0478a5913dffc2ac8e2538574cd821ffb1b485f1` |
| Subject 1/ADL/13.mp4 | `406dd142be0bf973302caabf38f1109d939b5f0154ef88158b3adc5a50859d51` |
| Subject 1/ADL/15.mp4 | `2cf0d421cfd8e34280bf02afc67a4f1d1abee3cd87a23f11e69ef393fedc6fdb` |

각 원본에 대해 `research/extract_pose.py INPUT OUTPUT`을 한 번, `--mask-bottom .2`를 추가해 한 번 더 실행한다. 이후 `node research/pilot.cjs POSE_JSON...`으로 조건별 집계를 생성한다. 샘플링은 브라우저와 같은 과거 프레임 선택 방식이다. 배포 ZIP은 코드와 집계만 포함한다.
