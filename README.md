[![Kinema 로봇 샌드박스](docs/kinema-banner.svg)](https://dotorilab.github.io/Kinema/)

# Kinema

로봇을 조립하고 물리 시뮬레이션에서 강화학습으로 움직임을 가르치는 Windows용 샌드박스입니다.

[![버전 v1.2.0](https://img.shields.io/badge/Kinema-v1.2.0-ff692f?labelColor=171b21)](https://github.com/DotoriLab/Kinema/releases/tag/v1.2.0)
[![사용 허가서](https://img.shields.io/badge/License-EULA-435367?labelColor=171b21)](LICENSE.txt)
[![공식 사이트](https://img.shields.io/badge/DotoriLab-Kinema-435367?labelColor=171b21)](https://dotorilab.github.io/Kinema/)

**[Windows 설치 파일 받기](https://github.com/DotoriLab/Kinema/releases/download/v1.2.0/Kinema-Setup.exe)** · [화면 도감 보기](https://dotorilab.github.io/Kinema/#workflow) · [릴리스 노트](https://github.com/DotoriLab/Kinema/releases/tag/v1.2.0)

## 한눈에 보기

로봇 팔이 목표를 지나쳤다면 **정책 재생**에서 손끝의 궤적을 확인하세요. 실험 노트에서 두 번의 학습을 골라 성공률과 설정 차이를 비교할 수 있습니다.

![학습 화면에서 로봇 팔의 궤적과 성공률, 평균 보상을 함께 보는 모습](images/kinema-train.png)

| 시작 화면 | 조립 |
| --- | --- |
| ![고정 팔, 바퀴 로봇, 4족 보행 틀](images/kinema-project.png) | ![부품 카드와 3D 조립 검사](images/kinema-assembly.png) |
| **과제** | **실험 노트** |
| ![목표가 나타날 공간을 정하는 과제 화면](images/kinema-scene.png) | ![실험별 곡선과 설정을 비교하는 실험 노트](images/kinema-monitor.png) |

## 주요 기능

**v1.2.0부터 CAPEK의 이름이 Kinema로 바뀌었습니다.** 한 작업대 상단에서 네 가지 모드를 오갑니다.

| 모드 | 할 수 있는 일 |
| --- | --- |
| 조립 | 몸체에 관절, 다리, 바퀴, 그리퍼를 붙입니다. PBR 3D 화면에서 연결과 치수를 검사합니다. URDF와 MJCF도 불러올 수 있습니다. |
| 과제 | 도달(팔 뻗기), 이동, 균형, 걷기, 집어서 넣기, 배달 체인 중 하나를 고릅니다. 목표가 나타날 범위를 3D 상자로 지정합니다. |
| 학습 | CPU에서 SAC, PPO, TD3를 실행합니다. 학습률을 고정하거나 선형으로 줄일 수 있습니다. 일시정지하거나 끝난 모델에서 이어서 학습할 수 있습니다. |
| 실험 노트 | 두 실험의 곡선을 겹쳐 봅니다. 바꾼 설정과 진단 기록을 확인하고 메모를 남깁니다. |

- **4족 보행 프리셋 `quad_v2`**: 뒷다리 무릎이 뒤로 꺾이는 구조가 추가됐습니다. 기존 `quad`도 그대로 선택할 수 있습니다.
- **정책 재생**: 학습 중인 로봇의 움직임을 3D로 보여 줍니다. 손끝 궤적, 자세 잔상, 여러 판 겹치기를 지원합니다. 느린 PC에서는 **보기**를 끄세요.
- **AI 조언(선택)**: 동의하면 학습 설정과 지표 요약만 Anthropic으로 보냅니다. 파일 경로와 API 키는 보내지 않으며, 키는 Windows 자격 증명 관리자에 저장됩니다. 비용은 본인 계정에 청구되며, 제안은 직접 적용하고 학습을 시작합니다.

## 설치와 첫 실험

Windows 10 또는 11 64비트가 필요합니다. 메모리는 8 GB 이상을 권장합니다. 디스크에 약 1 GB를 확보하세요. Python이나 개발 도구를 따로 설치할 필요가 없습니다. GPU가 없거나 3D가 안 되는 PC는 소프트웨어 방식으로 자동 전환합니다.

> 설치 파일에 코드 서명이 없어 Windows에서 "알 수 없는 게시자" 경고가 뜰 수 있습니다. **추가 정보 → 실행**으로 진행하고, [공식 배포 페이지](https://github.com/DotoriLab/Kinema/releases/tag/v1.2.0)에서 출처와 SHA-256을 확인하세요.

1. [Kinema-Setup.exe](https://github.com/DotoriLab/Kinema/releases/download/v1.2.0/Kinema-Setup.exe) 약 160 MiB를 내려받습니다.
2. 설치 파일을 실행합니다. 관리자 권한은 필요 없습니다. v1.1.0을 사용 중이면 기존 버전 위에 설치할 수 있습니다.
3. 시작 메뉴에서 **Kinema**를 엽니다. **고정 팔** 틀을 고릅니다.
4. **조립**에서 연결을 확인합니다. **과제**에서 **팔 뻗기**를 고릅니다.
5. **학습**에서 학습을 시작합니다. 정책 재생에서 손끝이 목표에 가까워지는지 확인합니다.

## 데이터와 문제 해결

조립, 학습, 재생은 내 PC에서 실행됩니다. 앱을 제거해도 기록은 남습니다.

| 기본 위치 | 내용 |
| --- | --- |
| `문서\Kinema\runs` | 학습 기록과 학습된 모델 |
| `문서\Kinema\my_configs` | 저장한 로봇 설정 |
| `문서\Kinema\logs` | 실행 기록과 오류 로그 |

기존 `문서\CAPEK` 폴더가 있으면 그대로 사용합니다. 저장 위치는 환경 변수 `KINEMA_DATA_DIR`로 지정합니다. 기존 `CAPEK_DATA_DIR`도 인식합니다.

- 오류가 나면 `logs\gui.log`를 확인하세요. 민감한 정보를 지운 뒤 재현 순서와 오류 문구를 [이슈](https://github.com/DotoriLab/Kinema/issues)에 남겨 주세요.
- 보안 문제는 [보안 안내](SECURITY.md)에 따라 비공개로 제보해 주세요.

## 문서와 라이선스

[공식 사이트](https://dotorilab.github.io/Kinema/) · [화면별 기능 안내](https://dotorilab.github.io/Kinema/#features) · [전체 릴리스](https://github.com/DotoriLab/Kinema/releases) · [사용 허가서](LICENSE.txt)

이 저장소는 설치 파일과 사용 안내를 배포합니다. 소스 코드는 공개하지 않습니다. 개인 학습, 교육, 연구 목적으로 무료로 사용할 수 있습니다. 수정, 역공학, 재배포, 상업적 사용은 허용하지 않습니다.

---

**DotoriLab** · [Beot](https://dotorilab.github.io/Beot/) · [clew](https://dotorilab.github.io/clew/) · [Sky_Farm](https://dotorilab.github.io/Sky_Farm/) · [JetDeck](https://dotorilab.github.io/JetDeck/) · [Kinema](https://dotorilab.github.io/Kinema/)
