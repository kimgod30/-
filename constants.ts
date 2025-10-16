
import type { Algorithms, ProjectsByAlgorithm, DataRequirements, ImplementationGuides } from './types';

export const algorithms: Algorithms = {
    'collaborative_filtering': {
      name: 'Collaborative Filtering (협업 필터링)',
      difficulty: '⭐ 쉬움',
      description: '"나랑 비슷한 취향을 가진 다른 사람들은 뭘 좋아할까?" 혹은 "이 상품을 좋아한 사람들은 어떤 다른 상품을 좋아했을까?"라는 질문에서 시작하는, 가장 직관적인 추천 방식입니다. 친구에게 영화를 추천받는 것과 비슷해요.',
      types: ['User-based CF', 'Item-based CF'],
      howItWorks: [
        '사용자-아이템 매트릭스 생성',
        '유사도 계산 (코사인, 피어슨 등)',
        '이웃 선택 (K-NN)',
        '평점 예측 및 추천'
      ],
      pros: [
        '구현이 간단하고 직관적',
        '설명 가능성 높음 ("이 제품을 산 사람들은...")',
        '도메인 지식 불필요',
        '소규모 데이터에서도 작동'
      ],
      cons: [
        'Cold Start 문제 (신규 사용자/아이템)',
        'Sparsity 문제 (데이터 희소성)',
        '확장성 낮음 (대규모 데이터 처리 어려움)',
        '계산 비용 높음'
      ],
      useCases: [
        'Amazon 초기 "함께 구매한 상품"',
        'Netflix 초기 영화 추천',
        '작은 이커머스 플랫폼',
        '사내 문서 추천 시스템'
      ],
      whenToUse: [
        '사용자 수 < 10,000명',
        '명시적 피드백(평점) 있을 때',
        '설명 가능성이 중요할 때',
        '빠른 프로토타입 필요할 때'
      ],
      generation: '2세대: 개인화 예측',
      paradigm: '예측(Prediction)',
      keyConcept: '사용자 또는 아이템 간의 \'유사도\'를 기반으로 평점을 예측합니다. "나와 비슷한 사람이 좋아한 것"이라는 직관적인 아이디어를 사용합니다.',
      studyResources: [
        '📚 "Programming Collective Intelligence" by Toby Segaran',
        '🎓 Coursera - Recommender Systems Specialization',
        '💻 Surprise Library 튜토리얼'
      ]
    },
    'content_based': {
      name: 'Content-Based Filtering (콘텐츠 기반)',
      difficulty: '⭐ 쉬움',
      description: "내가 재미있게 본 영화의 '내용(줄거리, 장르, 배우 등)'을 분석해서, 그것과 비슷한 내용의 다른 영화를 추천해주는 방식입니다. 한 가지에 꽂혔을 때 비슷한 것들을 계속 찾아보는 것과 같아요.",
      types: ['TF-IDF 기반', '임베딩 기반', '속성 매칭'],
      howItWorks: [
        '아이템 특성 벡터 생성',
        '사용자 프로필 구축',
        '유사도 계산 (코사인 유사도)',
        '매칭 점수 기반 추천'
      ],
      pros: [
        'Cold Start 해결 (아이템 측면)',
        '사용자 독립적',
        '새 아이템 즉시 추천 가능',
        '투명하고 설명 가능'
      ],
      cons: [
        'Over-specialization (비슷한 것만)',
        '다양성 부족',
        '특성 추출에 도메인 지식 필요',
        '신규 사용자 문제 여전히 존재'
      ],
      useCases: [
        'Pandora Music Genome Project',
        '뉴스 기사 추천',
        '영화/책 추천',
        '구인구직 매칭'
      ],
      whenToUse: [
        '아이템 메타데이터 풍부할 때',
        '신규 아이템 많을 때',
        '사용자 데이터 부족할 때',
        '텍스트/이미지 콘텐츠 다룰 때'
      ],
      generation: '2세대: 개인화 예측',
      paradigm: '예측(Prediction)',
      keyConcept: '아이템의 \'내용(콘텐츠)\' 자체를 분석하여 사용자가 과거에 좋아했던 것과 비슷한 아이템을 찾아 평점을 예측합니다.',
      studyResources: [
        '📚 "Speech and Language Processing" - TF-IDF 챕터',
        '🎓 Scikit-learn TF-IDF 튜토리얼',
        '💻 Sentence Transformers 실습'
      ]
    },
    'matrix_factorization': {
      name: 'Matrix Factorization (행렬 분해)',
      difficulty: '⭐⭐ 보통',
      description: "사용자와 아이템의 거대한 평가표를 '영화의 숨겨진 특징(예: 감성, 스토리 라인)'과 '사용자의 숨겨진 취향'이라는 두 개의 작은 표로 분해하는 기술입니다. 이 숨겨진 취향과 특징을 통해 내가 아직 안 봤지만 좋아할 만한 영화를 예측해내죠.",
      types: ['SVD', 'SVD++', 'NMF', 'ALS'],
      howItWorks: [
        '사용자-아이템 매트릭스 R 준비',
        'R ≈ U × V^T로 분해',
        '잠재 요인 학습 (경사하강법)',
        '내적으로 평점 예측'
      ],
      pros: [
        'Netflix Prize 우승 알고리즘',
        '확장성 우수',
        '잠재 요인 발견 가능',
        'Sparsity 처리 우수'
      ],
      cons: [
        'Cold Start 문제 여전',
        '설명 가능성 낮음',
        '하이퍼파라미터 튜닝 필요',
        '계산 복잡도 높음'
      ],
      useCases: [
        'Netflix 2009년 시스템',
        'Spotify 음악 추천',
        '대규모 이커머스',
        '영화/드라마 플랫폼'
      ],
      whenToUse: [
        '사용자 수 > 10,000명',
        '명시적 피드백 있을 때',
        'Sparsity 있지만 패턴 존재',
        '성능이 중요할 때'
      ],
      generation: '2세대: 개인화 예측',
      paradigm: '예측(Prediction) + 잠재요인',
      keyConcept: '사용자와 아이템의 상호작용을 \'잠재 요인(Latent Factor)\'으로 분해하여 숨겨진 취향을 발견하고 평점을 예측합니다.',
      studyResources: [
        '📚 Netflix Prize 논문들',
        '🎓 "Matrix Factorization Techniques" - Yehuda Koren',
        '💻 Surprise SVD 튜토리얼'
      ]
    },
    'deep_learning': {
      name: 'Deep Learning (딥러닝)',
      difficulty: '⭐⭐⭐ 어려움',
      description: "사람의 뇌신경망을 모방한 '인공신경망'을 사용해, 말로는 설명하기 힘든 복잡하고 미묘한 취향의 패턴까지 학습하는 방식입니다. '금요일 밤에 액션 영화를 보는 사람들은 피자를 주문할 가능성이 높다'와 같은 복잡한 관계도 파악해내죠.",
      types: ['NCF', 'Wide & Deep', 'DeepFM', 'AutoRec'],
      howItWorks: [
        '사용자/아이템 임베딩 생성',
        '다층 신경망으로 상호작용 학습',
        '비선형 패턴 포착',
        '최종 점수 예측'
      ],
      pros: [
        '비선형 패턴 학습',
        '다양한 특성 자동 결합',
        '최고 수준 성능',
        '확장성 우수'
      ],
      cons: [
        '많은 학습 데이터 필요',
        'GPU 필수 (계산 비용)',
        '설명 가능성 매우 낮음',
        '과적합 위험',
        '구현 복잡도 높음'
      ],
      useCases: [
        'YouTube 영상 추천',
        'Pinterest 핀 추천',
        'Alibaba 상품 추천',
        'TikTok For You'
      ],
      whenToUse: [
        '데이터 > 100,000건',
        'GPU 인프라 있을 때',
        '최고 성능 필요할 때',
        '복잡한 특성 많을 때'
      ],
      generation: '3세대: 컨텍스트 랭킹',
      paradigm: '랭킹(Ranking)',
      keyConcept: '복잡한 비선형 관계를 학습하여 사용자와 아이템의 모든 컨텍스트 정보를 활용, 가장 적절한 \'순위\'를 매깁니다.',
      studyResources: [
        '📚 "Neural Collaborative Filtering" - He et al.',
        '🎓 PyTorch 추천시스템 튜토리얼',
        '💻 TensorFlow Recommenders'
      ]
    },
    'hybrid': {
      name: 'Hybrid Systems (하이브리드)',
      difficulty: '⭐⭐⭐ 어려움',
      description: "하나의 방법만 쓰지 않고, 콘텐츠 기반, 협업 필터링 등 여러 추천 알고리즘을 섞어서 각 방식의 장점은 취하고 단점은 보완하는 '어벤져스' 같은 종합 추천 시스템입니다. 대부분의 실제 서비스는 이 방식을 사용해요.",
      types: ['Weighted', 'Switching', 'Mixed', 'Feature Combination'],
      howItWorks: [
        '여러 알고리즘 독립 실행',
        '결과 결합 (가중치/스위칭)',
        'Ensemble 학습',
        '최종 추천 생성'
      ],
      pros: [
        'Cold Start 완화',
        '각 기법의 장점 결합',
        '가장 높은 실전 성능',
        '유연한 시스템'
      ],
      cons: [
        '구현 복잡도 매우 높음',
        '여러 모델 유지보수',
        '계산 비용 증가',
        '튜닝 어려움'
      ],
      useCases: [
        'Netflix 현재 시스템',
        'Amazon 추천',
        'Spotify Discover Weekly',
        'LinkedIn 추천'
      ],
      whenToUse: [
        'Cold Start 심각할 때',
        '여러 데이터 소스 있을 때',
        '최고 성능 필요할 때',
        '충분한 리소스 있을 때'
      ],
      generation: '3세대: 컨텍스트 랭킹',
      paradigm: '앙상블(Ensemble) / 랭킹(Ranking)',
      keyConcept: '여러 모델의 예측 결과를 결합하여 각 모델의 단점을 보완하고, 전반적인 랭킹 성능을 극대화합니다.',
      studyResources: [
        '📚 "Hybrid Recommender Systems" - Burke',
        '🎓 LightFM 튜토리얼',
        '💻 실전 하이브리드 사례 연구'
      ]
    },
    'bandit': {
      name: 'Bandit Algorithms (밴딧 알고리즘)',
      difficulty: '⭐⭐⭐ 어려움',
      description: "어떤 아이템이 가장 인기가 많을지 '슬롯머신'처럼 테스트해보는 방식입니다. 가장 좋아 보이는 것(활용)과 아직 잘 모르지만 잠재력 있어 보이는 것(탐색) 사이에서 최적의 균형을 찾아내, 실시간으로 가장 효과적인 추천을 찾아갑니다.",
      types: ['Epsilon-Greedy', 'UCB (Upper Confidence Bound)', 'Thompson Sampling'],
      howItWorks: [
        '각 아이템(슬롯머신 팔)의 보상 확률을 추정',
        '\'활용\': 현재까지 가장 좋았던 아이템을 추천',
        '\'탐색\': 아직 정보가 부족한 다른 아이템을 추천',
        '피드백을 받아 각 아이템의 보상 확률을 업데이트'
      ],
      pros: [
        'Cold Start 문제에 효과적 (신규 아이템)',
        '실시간으로 빠르게 학습하고 적응',
        '구현이 비교적 간단하고 계산 비용이 낮음',
        '후회(Regret)를 최소화하는 방향으로 작동'
      ],
      cons: [
        '사용자 개인화가 약함 (Contextual Bandit으로 보완)',
        '장기적인 사용자 시퀀스를 고려하지 못함',
        '아이템 간의 관계를 학습하지 않음',
        '아이템 수가 너무 많으면 탐색 비효율'
      ],
      useCases: [
        '뉴스 웹사이트 헤드라인 A/B 테스트 및 추천',
        '이커머스 홈페이지 배너 광고 최적화',
        'UI/UX 디자인 요소 최적화',
        '신약 후보 물질 탐색'
      ],
      whenToUse: [
        '신규 아이템이 자주 추가될 때',
        '빠르게 최적의 선택을 찾아야 할 때',
        '개인화보다 아이템의 효율이 중요할 때',
        'A/B 테스트를 자동화하고 싶을 때'
      ],
      generation: '3세대: 컨텍스트 랭킹',
      paradigm: '탐색과 활용(Explore-Exploit)',
      keyConcept: '실시간 피드백을 통해 \'탐색\'과 \'활용\'의 균형을 맞추어, 가장 효과적인 아이템을 동적으로 찾아냅니다.',
      studyResources: [
        '📚 "Bandit Algorithms for Website Optimization" - John Myles White',
        '🎓 "A Tutorial on Thompson Sampling" - Russo et al.',
        '💻 Vowpal Wabbit 라이브러리'
      ]
    },
    'sequence': {
      name: 'Sequence Models (시퀀스 모델)',
      difficulty: '⭐⭐⭐⭐ 매우 어려움',
      description: "사용자가 '어떤 순서로' 상품을 보고 클릭했는지를 학습하여 '바로 다음에' 관심을 가질 만한 것을 예측합니다. 유튜브에서 영상을 다 보고 나면 바로 다음 영상을 추천해주는 것이 대표적인 예시입니다.",
      types: ['RNN', 'LSTM', 'GRU4Rec', 'SASRec', 'Transformer'],
      howItWorks: [
        '사용자 행동 시퀀스 구성',
        '순환 신경망으로 패턴 학습',
        '다음 행동 예측',
        '세션 기반 추천'
      ],
      pros: [
        '시간적 패턴 포착',
        '세션 기반 추천 강력',
        '사용자 의도 변화 추적',
        '최신 트렌드 반영'
      ],
      cons: [
        '매우 많은 데이터 필요',
        '실시간 추론 비용 높음',
        '구현 매우 복잡',
        'Cold Start 여전히 존재'
      ],
      useCases: [
        'YouTube "다음 영상"',
        'Spotify 자동재생',
        'TikTok 피드',
        '세션 기반 쇼핑'
      ],
      whenToUse: [
        '시퀀스 데이터 풍부',
        '"다음" 예측이 중요',
        '최신 기술 도입 가능',
        '대규모 데이터 + GPU'
      ],
      generation: '4세대: 의도 및 시퀀스',
      paradigm: '다음 행동 예측(Next-item Prediction)',
      keyConcept: '사용자의 행동 \'순서\'를 학습하여 세션 내에서 다음에 관심을 가질 아이템이 무엇인지 직접적으로 예측합니다.',
      studyResources: [
        '📚 "Session-based Recommendations with RNNs" - Hidasi',
        '🎓 "Self-Attentive Sequential Recommendation" - SASRec',
        '💻 PyTorch Sequence Models'
      ]
    },
    'graph_based': {
      name: 'Graph-based (그래프 기반)',
      difficulty: '⭐⭐⭐⭐ 매우 어려움',
      description: "사용자, 상품, 브랜드 등 세상의 모든 관계를 거대한 '인물 관계도'처럼 그려서 분석하는 방식입니다. 이 관계도를 따라가며 '너와 연결된 사람들이 좋아하더라' 또는 '이 상품과 깊은 관계가 있는 상품이야'라며 똑똑한 추천을 해줍니다.",
      types: ['Personalized PageRank', 'Graph Embedding', 'GNN (Graph Neural Networks)'],
      howItWorks: [
        '사용자-아이템 상호작용 그래프 생성',
        '그래프 임베딩으로 노드(사용자/아이템)를 벡터로 표현',
        'GNN을 통해 이웃 노드의 정보를 집계하여 노드 표현 학습',
        '학습된 벡터로 링크 예측(추천)'
      ],
      pros: [
        '고차원적이고 복잡한 관계 학습 가능',
        '다양한 정보(소셜 관계 등) 통합 용이',
        '경로 탐색을 통해 추천의 설명 가능성 확보 가능',
        '전이 학습(Inductive learning)에 강점'
      ],
      cons: [
        '그래프 구축 및 처리 비용이 매우 높음',
        '모델 복잡도가 높고 구현이 어려움',
        '대규모 그래프에서는 확장성 문제 발생',
        'GNN 학습에 많은 데이터와 컴퓨팅 자원 필요'
      ],
      useCases: [
        'Pinterest PinSage (이미지 추천)',
        'Alibaba 소셜 커머스 추천',
        '사기 탐지 시스템 (Fraud Detection)',
        '논문/인용 네트워크 추천'
      ],
      whenToUse: [
        '데이터 간의 관계가 복잡하고 중요할 때',
        '소셜 네트워크, 지식 그래프 등 추가 정보 활용 시',
        '최고 수준의 성능과 새로운 발견이 필요할 때',
        'GPU 인프라와 전문 인력이 있을 때'
      ],
      generation: '4세대: 의도 및 시퀀스',
      paradigm: '관계 기반 랭킹(Relation-based Ranking)',
      keyConcept: '사용자, 아이템 및 다양한 개체 간의 복잡한 \'관계\'를 그래프로 모델링하여, 고차원적인 정보를 바탕으로 추천합니다.',
      studyResources: [
        '📚 "Graph Neural Networks: A Review" - Zhou et al.',
        '🎓 Stanford CS224W: Machine Learning with Graphs',
        '💻 PyTorch Geometric, DGL 라이브러리'
      ]
    },
    'reinforcement_learning': {
      name: 'Reinforcement Learning (강화학습)',
      difficulty: '⭐⭐⭐⭐⭐ 전문가',
      description: "추천 시스템을 '알파고'처럼 학습시키는 방식입니다. 시스템이 추천을 했을 때 사용자가 좋은 반응(클릭, 구매 등)을 보이면 '보상'을 줘서, 어떻게 하면 장기적으로 더 큰 보상을 받을 수 있을지 스스로 전략을 터득하게 만듭니다.",
      types: ['Contextual Bandits', 'DQN (Deep Q-Network)', 'Actor-Critic'],
      howItWorks: [
        '환경(사용자), 에이전트(추천시스템), 행동(추천), 보상(피드백) 정의',
        '에이전트가 행동(추천)을 수행',
        '사용자로부터 피드백(클릭, 구매 등)을 보상으로 받음',
        '장기적인 누적 보상을 최대화하는 정책(Policy) 학습'
      ],
      pros: [
        '장기적인 사용자 가치(LTV) 극대화 가능',
        '실시간 피드백에 동적으로 적응',
        '탐색-활용 딜레마를 효과적으로 관리',
        '사용자 여정 전체를 고려한 추천'
      ],
      cons: [
        '오프라인 평가가 매우 어려움',
        '실제 서비스 적용 시 위험 부담 (잘못된 탐색)',
        '상태(State)와 행동(Action) 공간이 매우 커서 학습이 어려움',
        '보상 설계가 매우 중요하고 까다로움'
      ],
      useCases: [
        '뉴스 피드 추천 (실시간성 중요)',
        'YouTube 홈페이지 추천',
        '광고 최적화 (Bidding 전략)',
        '음악 스트리밍 서비스의 라디오 스테이션'
      ],
      whenToUse: [
        '사용자 피드백이 즉각적이고 연속적일 때',
        '장기적인 사용자 인게이지먼트가 목표일 때',
        '추천의 순서와 타이밍이 중요할 때',
        '시뮬레이션 환경 구축이 가능할 때'
      ],
      generation: '4세대: 의도 및 시퀀스',
      paradigm: '장기적 가치 최적화(Long-term Value Maximization)',
      keyConcept: '단기적인 클릭률이 아닌, 사용자의 \'장기적인 만족도\'를 최대화하는 추천 \'정책\'을 학습합니다.',
      studyResources: [
        '📚 "Reinforcement Learning: An Introduction" - Sutton and Barto',
        '🎓 "Deep Reinforcement Learning for Recommender Systems" - Afsar et al.',
        '💻 OpenAI Gym, Ray RLLib'
      ]
    }
  };

  export const projectsByAlgorithm: ProjectsByAlgorithm = {
    'collaborative_filtering': [
      {
        id: 'cf_ecommerce',
        title: '소규모 쇼핑몰 상품 추천',
        description: '구매 이력 기반 "함께 구매한 상품" 추천',
        difficulty: '입문',
        timeline: '4-6주',
        impact: '교차 판매 15-20% 증가',
        domains: ['이커머스', 'B2C']
      },
      {
        id: 'cf_docs',
        title: '사내 문서 추천 시스템',
        description: '직원 조회 이력 기반 관련 문서 추천',
        difficulty: '입문',
        timeline: '3-4주',
        impact: '문서 발견율 30% 향상',
        domains: ['사내 시스템', 'B2B']
      },
      {
        id: 'cf_community',
        title: '커뮤니티 게시물 추천',
        description: '사용자 좋아요/댓글 기반 게시물 추천',
        difficulty: '입문',
        timeline: '4-5주',
        impact: '체류시간 25% 증가',
        domains: ['소셜', '커뮤니티']
      }
    ],
    'content_based': [
      {
        id: 'cb_news',
        title: '뉴스 기사 자동 추천',
        description: 'TF-IDF 기반 유사 기사 추천',
        difficulty: '입문',
        timeline: '3-4주',
        impact: '클릭률 30% 향상',
        domains: ['미디어', '콘텐츠']
      },
      {
        id: 'cb_music',
        title: '음악 플레이리스트 생성',
        description: '음악 특성 기반 유사곡 추천',
        difficulty: '중급',
        timeline: '5-6주',
        impact: '청취 시간 40% 증가',
        domains: ['엔터테인먼트', '음악']
      },
      {
        id: 'cb_learning',
        title: '학습 콘텐츠 커리큘럼',
        description: '난이도 기반 맞춤 강의 추천',
        difficulty: '중급',
        timeline: '6-8주',
        impact: '완료율 35% 향상',
        domains: ['교육', 'EdTech']
      }
    ],
    'matrix_factorization': [
      {
        id: 'mf_video',
        title: '영화/드라마 개인화 추천',
        description: 'SVD 기반 시청 취향 분석 및 추천',
        difficulty: '중급',
        timeline: '8-10주',
        impact: '시청 완료율 30% 향상',
        domains: ['OTT', '영상']
      },
      {
        id: 'mf_ecommerce',
        title: '대규모 상품 추천 엔진',
        description: 'ALS 기반 구매 패턴 분석',
        difficulty: '중급',
        timeline: '10-12주',
        impact: '구매 전환율 25% 증가',
        domains: ['이커머스', 'B2C']
      },
      {
        id: 'mf_education',
        title: '교육 콘텐츠 추천 플랫폼',
        description: '학습 이력 기반 강의 추천',
        difficulty: '중급',
        timeline: '10-12주',
        impact: '학습 완료율 40% 향상',
        domains: ['교육', 'EdTech']
      }
    ],
    'deep_learning': [
      {
        id: 'dl_video',
        title: 'YouTube 스타일 영상 추천',
        description: 'NCF로 개인화 추천',
        difficulty: '고급',
        timeline: '16-20주',
        impact: '시청 시간 50% 증가',
        domains: ['OTT', '영상']
      },
      {
        id: 'dl_ecommerce',
        title: '딥러닝 상품 추천',
        description: 'Wide & Deep 모델 활용',
        difficulty: '고급',
        timeline: '16-20주',
        impact: '전환율 35% 향상',
        domains: ['이커머스', 'B2C']
      },
      {
        id: 'dl_social',
        title: '소셜 피드 개인화',
        description: 'DeepFM 기반 인게이지먼트 예측',
        difficulty: '고급',
        timeline: '20-24주',
        impact: '인게이지먼트 45% 증가',
        domains: ['소셜', '커뮤니티']
      }
    ],
    'hybrid': [
      {
        id: 'hy_ecommerce',
        title: '전사 추천 시스템 구축',
        description: 'CF + Content + Deep Learning 결합',
        difficulty: '고급',
        timeline: '20-24주',
        impact: '매출 30% 증가',
        domains: ['이커머스', 'B2C']
      },
      {
        id: 'hy_education',
        title: 'L&D 학습 추천 플랫폼',
        description: 'LightFM 하이브리드 모델',
        difficulty: '고급',
        timeline: '24-28주',
        impact: '학습 효율 50% 향상',
        domains: ['교육', 'EdTech']
      },
      {
        id: 'hy_media',
        title: '콘텐츠 발견 플랫폼',
        description: '다중 알고리즘 앙상블',
        difficulty: '고급',
        timeline: '24-28주',
        impact: '체류시간 60% 증가',
        domains: ['미디어', '콘텐츠']
      }
    ],
    'sequence': [
      {
        id: 'sq_video',
        title: '"다음 영상" 추천 시스템',
        description: 'Transformer 기반 시퀀스 추천',
        difficulty: '전문가',
        timeline: '24-28주',
        impact: '세션 길이 70% 증가',
        domains: ['OTT', '영상']
      },
      {
        id: 'sq_music',
        title: '음악 자동재생',
        description: 'GRU4Rec 기반 플레이리스트',
        difficulty: '전문가',
        timeline: '20-24주',
        impact: '청취 시간 60% 증가',
        domains: ['엔터테인먼트', '음악']
      },
      {
        id: 'sq_shopping',
        title: '세션 기반 쇼핑 추천',
        description: 'LSTM 실시간 추천',
        difficulty: '전문가',
        timeline: '24-28주',
        impact: '구매 전환율 40% 증가',
        domains: ['이커머스', 'B2C']
      }
    ],
    'bandit': [
      {
        id: 'bd_news_headline',
        title: '뉴스 헤드라인 자동 최적화',
        description: '톰슨 샘플링을 이용해 여러 헤드라인 후보 중 가장 클릭률이 높은 것을 실시간으로 노출',
        difficulty: '고급',
        timeline: '10-14주',
        impact: '기사 클릭률(CTR) 15% 향상',
        domains: ['미디어', '콘텐츠']
      },
      {
        id: 'bd_ecommerce_banner',
        title: '이커머스 홈페이지 배너 최적화',
        description: 'UCB 밴딧 알고리즘을 사용하여 홈페이지 상단 배너에 노출할 상품/기획전을 동적으로 선택',
        difficulty: '중급',
        timeline: '8-12주',
        impact: '배너 클릭 후 구매 전환율 20% 증가',
        domains: ['이커머스', '마케팅']
      }
    ],
    'graph_based': [
      {
        id: 'gb_social_friend',
        title: '소셜 네트워크 친구 추천',
        description: 'GNN을 활용하여 \'함께 아는 친구\' 이상의 관계성을 파악하고 친구 추천',
        difficulty: '전문가',
        timeline: '24-30주',
        impact: '친구 연결 수 40% 증가',
        domains: ['소셜', '네트워킹']
      },
      {
        id: 'gb_fraud_detection',
        title: '금융 사기 거래 탐지 시스템',
        description: '사용자-계좌-거래 그래프에서 이상 패턴을 학습하여 사기 거래 실시간 탐지',
        difficulty: '전문가',
        timeline: '28-36주',
        impact: '사기 탐지율 25% 향상',
        domains: ['핀테크', '보안']
      }
    ],
    'reinforcement_learning': [
      {
        id: 'rl_news_feed',
        title: '개인화 뉴스 피드 최적화',
        description: 'DQN을 사용하여 사용자의 장기적 인게이지먼트를 극대화하는 뉴스 피드 구성',
        difficulty: '전문가',
        timeline: '30-40주',
        impact: '세션 당 체류 시간 50% 증가',
        domains: ['미디어', '콘텐츠']
      },
      {
        id: 'rl_ad_bidding',
        title: '실시간 광고 입찰 최적화',
        description: '강화학습 에이전트를 통해 예산 내에서 광고 노출 대비 클릭률(CTR)을 최대화하는 입찰 전략 학습',
        difficulty: '전문가',
        timeline: '30-36주',
        impact: '광고비 대비 수익률(ROAS) 20% 개선',
        domains: ['애드테크', '마케팅']
      }
    ]
  };

  export const dataRequirements: DataRequirements = {
    'cf_ecommerce': {
      essential: [
        {
          name: '사용자-상품 구매 이력',
          format: 'CSV/DB',
          example: 'user_id, item_id, timestamp, quantity',
          minSize: '최소 1,000건 (사용자 100명 × 평균 10개 구매)'
        },
        {
          name: '상품 기본 정보',
          format: 'CSV/JSON',
          example: 'item_id, name, category, price',
          minSize: '최소 500개 상품'
        }
      ],
      optional: [
        {
          name: '평점 데이터',
          format: 'CSV',
          example: 'user_id, item_id, rating (1-5)',
          benefit: '명시적 선호도로 정확도 15% 향상'
        },
        {
          name: '상품 조회 로그',
          format: 'CSV',
          example: 'user_id, item_id, timestamp, duration',
          benefit: '암묵적 피드백으로 커버리지 20% 증가'
        }
      ],
      preparation: [
        '중복 데이터 제거',
        '결측값 처리 (NA → 0 또는 제거)',
        'User/Item ID 정규화',
        '시간순 정렬',
        'Train/Test 분리 (80/20)'
      ]
    },
    'cf_docs': {
      essential: [
        {
          name: '문서 조회 로그',
          format: 'CSV/DB',
          example: 'user_id, doc_id, timestamp, read_time',
          minSize: '최소 2,000건 (직원 50명 × 평균 40개)'
        },
        {
          name: '문서 메타데이터',
          format: 'CSV',
          example: 'doc_id, title, category, author, created_date',
          minSize: '최소 200개 문서'
        }
      ],
      optional: [
        {
          name: '사용자 부서/직무',
          format: 'CSV',
          example: 'user_id, department, job_title',
          benefit: 'Cold Start 문제 완화'
        }
      ],
      preparation: [
        '비활성 사용자 필터링 (< 5개 조회)',
        '조회 시간 3초 이하 제거',
        '중복 조회 카운팅',
        '암묵적 평점 생성 (조회 횟수 → 점수)'
      ]
    },
    'cb_news': {
      essential: [
        {
          name: '기사 텍스트',
          format: 'JSON/CSV',
          example: 'article_id, title, content, category',
          minSize: '최소 1,000개 기사'
        },
        {
          name: '사용자 읽기 이력',
          format: 'CSV',
          example: 'user_id, article_id, timestamp',
          minSize: '최소 5,000건'
        }
      ],
      optional: [
        {
          name: '기사 태그',
          format: 'JSON',
          example: 'article_id, tags: [tag1, tag2, ...]',
          benefit: '추천 정확도 10% 향상'
        }
      ],
      preparation: [
        '텍스트 전처리 (불용어 제거, 형태소 분석)',
        'TF-IDF 벡터 생성',
        '유사도 매트릭스 계산',
        '임계값 설정 (유사도 > 0.3)'
      ]
    },
    'mf_video': {
      essential: [
        {
          name: '시청 이력',
          format: 'CSV/DB',
          example: 'user_id, video_id, timestamp, watch_duration',
          minSize: '최소 10,000건'
        },
        {
          name: '평점 데이터',
          format: 'CSV',
          example: 'user_id, video_id, rating (1-5)',
          minSize: '최소 5,000건'
        }
      ],
      optional: [
        {
          name: '영상 메타데이터',
          format: 'JSON',
          example: 'video_id, genre, actors, director, year',
          benefit: 'Cold Start 해결에 도움'
        }
      ],
      preparation: [
        'Implicit Feedback 변환 (시청 완료율 → 암묵적 평점)',
        'Sparsity 확인 (1 - 채워진 비율)',
        'SVD 차원 결정 (일반적으로 50-200)',
        'Train/Validation/Test 분리 (70/15/15)'
      ]
    },
    'dl_video': {
      essential: [
        {
          name: '사용자-영상 상호작용',
          format: 'CSV/Parquet',
          example: 'user_id, video_id, interaction_type, timestamp',
          minSize: '최소 100,000건'
        },
        {
          name: '사용자 프로필',
          format: 'CSV',
          example: 'user_id, age, gender, location, device',
          minSize: '최소 10,000명'
        },
        {
          name: '영상 특성',
          format: 'JSON',
          example: 'video_id, genre, duration, upload_date, tags',
          minSize: '최소 5,000개 영상'
        }
      ],
      optional: [
        {
          name: '영상 임베딩',
          format: 'NPY/HDF5',
          example: 'video_id → 512차원 벡터',
          benefit: 'Cold Start 영상 추천 가능'
        }
      ],
      preparation: [
        'Feature Engineering (시청 시간대, 디바이스 등)',
        'Negative Sampling (안 본 영상 샘플링)',
        '임베딩 차원 결정 (64-256)',
        'GPU 메모리 고려한 배치 크기 설정'
      ]
    },
    'hy_ecommerce': {
      essential: [
        {
          name: '구매/조회 이력',
          format: 'CSV/DB',
          example: 'user_id, item_id, event_type, timestamp',
          minSize: '최소 50,000건'
        },
        {
          name: '상품 속성',
          format: 'JSON',
          example: 'item_id, category, brand, price, description',
          minSize: '최소 2,000개 상품'
        },
        {
          name: '사용자 프로필',
          format: 'CSV',
          example: 'user_id, age, gender, location',
          minSize: '최소 5,000명'
        }
      ],
      optional: [
        {
          name: '장바구니 데이터',
          format: 'CSV',
          example: 'session_id, item_ids[]',
          benefit: '세션 기반 추천 가능'
        }
      ],
      preparation: [
        'Multi-source 데이터 통합',
        'Feature Store 구축',
        '각 모델별 데이터 파이프라인',
        'Ensemble 가중치 학습용 Validation Set'
      ]
    },
    'sq_video': {
      essential: [
        {
          name: '시청 시퀀스',
          format: 'JSON/Parquet',
          example: '[{user_id, session_id, video_sequence[], timestamps[]}]',
          minSize: '최소 100,000개 세션'
        },
        {
          name: '영상 메타데이터',
          format: 'JSON',
          example: 'video_id, title, category, duration',
          minSize: '최소 10,000개 영상'
        }
      ],
      optional: [
        {
          name: '완료율 패턴',
          format: 'CSV',
          example: 'user_id, video_id, completion_rate',
          benefit: '스킵 패턴 학습으로 정확도 향상'
        }
      ],
      preparation: [
        '시퀀스 길이 표준화 (Padding/Truncation)',
        'Position Encoding 적용',
        'Next Item Prediction 학습 데이터 생성',
        '긴 시퀀스 처리 전략 (Sliding Window)'
      ]
    },
    'bd_news_headline': {
      essential: [
        {
          name: '기사-헤드라인 후보군',
          format: 'JSON',
          example: '{article_id, [headline1, headline2, ...]}',
          minSize: '기사당 2개 이상 헤드라인'
        },
        {
          name: '실시간 노출/클릭 로그',
          format: 'Streaming (Kafka, Kinesis)',
          example: 'article_id, headline_id, impression, click',
          minSize: '기사당 최소 1,000회 노출 데이터'
        }
      ],
      optional: [
        {
          name: '사용자 세그먼트 정보',
          format: 'CSV/DB',
          example: 'user_id, segment (e.g. sports_fan)',
          benefit: 'Contextual Bandit으로 개인화 가능'
        }
      ],
      preparation: [
        'A/B 테스트 프레임워크 연동',
        '빠른 피드백 루프를 위한 로그 집계 시스템',
        '보상 함수 정의 (클릭=1, 노클릭=0)',
        '초기 탐색 기간 설정'
      ]
    },
    'gb_social_friend': {
      essential: [
        {
          name: '사용자 관계 데이터 (Adjacency List)',
          format: 'CSV/DB',
          example: 'user1_id, user2_id, relationship_type',
          minSize: '최소 10,000명 사용자, 50,000개 관계'
        },
        {
          name: '사용자 프로필 (Node Features)',
          format: 'CSV',
          example: 'user_id, school, company, location',
          minSize: '전체 사용자의 80% 이상'
        }
      ],
      optional: [
        {
          name: '그룹 가입 정보',
          format: 'CSV',
          example: 'user_id, group_id',
          benefit: '커뮤니티 기반 추천 정확도 향상'
        }
      ],
      preparation: [
        '그래프 데이터베이스(Neo4j 등) 구축 또는 라이브러리 선정',
        '노드/엣지 특성(Feature) 정의 및 벡터화',
        '그래프 샘플링 전략 수립 (대규모 그래프 처리용)',
        'Link Prediction을 위한 학습/검증셋 분리'
      ]
    },
    'rl_news_feed': {
      essential: [
        {
          name: '실시간 사용자 행동 로그',
          format: 'Streaming (Kafka, Kinesis)',
          example: 'user_id, article_id, action, timestamp',
          minSize: '일일 최소 100,000건의 상호작용 로그'
        },
        {
          name: '기사 메타데이터',
          format: 'DB/JSON',
          example: 'article_id, category, keywords, created_date',
          minSize: '최소 5,000개 기사'
        }
      ],
      optional: [
        {
          name: '상세 행동 로그',
          format: 'Streaming',
          example: 'scroll_depth, dwell_time, is_shared',
          benefit: '더 정교한 보상(Reward) 설계 가능'
        }
      ],
      preparation: [
        'State, Action, Reward 명확히 정의',
        '오프라인 시뮬레이션 환경 구축 (로그 데이터 기반)',
        '실시간 로그 스트리밍 파이프라인 구축',
        '탐색(Exploration) 실패 시를 대비한 안전장치 마련'
      ]
    }
  };

  export const implementationGuides: ImplementationGuides = {
    'collaborative_filtering': {
      recommendedLibraries: [
        { name: 'Surprise', description: '추천 시스템을 위한 Python scikit. 다양한 CF 알고리즘(SVD, KNN 등)을 쉽게 사용할 수 있음.', url: 'https://surprise.readthedocs.io/' },
        { name: 'Scikit-learn', description: '유사도 계산(cosine_similarity) 등 CF의 일부 요소를 구현하는 데 사용할 수 있음.', url: 'https://scikit-learn.org/' }
      ],
      prototypingSteps: [
        'Pandas로 데이터 로드 (user, item, rating)',
        'Surprise의 Reader, Dataset 객체로 데이터 변환',
        'Train/Test 데이터셋 분리 (train_test_split)',
        '알고리즘 선택 및 학습 (e.g., SVD(), KNNBasic())',
        'Test 데이터셋으로 예측 (test())',
        '성능 평가 (accuracy.rmse(), accuracy.mae())'
      ],
      evaluationMetrics: [
        { name: 'RMSE (Root Mean Squared Error)', description: '예측 평점과 실제 평점 간의 차이를 측정. 예측 정확도를 나타냄.', idealValue: '낮을수록 좋음' },
        { name: 'MAE (Mean Absolute Error)', description: 'RMSE와 유사하지만, 오차의 절대값 평균을 사용. 직관적인 해석이 용이.', idealValue: '낮을수록 좋음' }
      ]
    },
    'content_based': {
      recommendedLibraries: [
        { name: 'Scikit-learn', description: '텍스트 처리를 위한 TF-IDF 벡터화, 유사도 계산 등 콘텐츠 기반 추천의 핵심 기능을 제공.', url: 'https://scikit-learn.org/' },
        { name: 'Gensim', description: '토픽 모델링(LDA)이나 Word2Vec 등 콘텐츠의 의미적 특성을 추출하는 데 유용.', url: 'https://radimrehurek.com/gensim/' }
      ],
      prototypingSteps: [
        'Pandas로 아이템 메타데이터(텍스트) 로드',
        'Scikit-learn의 TfidfVectorizer로 텍스트를 벡터로 변환',
        'cosine_similarity를 사용하여 아이템 간 유사도 행렬 계산',
        '특정 아이템과 가장 유사한 아이템 Top-N개 추출 함수 구현',
        '사용자 프로필(과거 선호 아이템) 기반으로 추천 목록 생성'
      ],
      evaluationMetrics: [
        { name: 'Precision@k', description: '추천한 K개 아이템 중 사용자가 실제로 선호한 아이템의 비율.', idealValue: '높을수록 좋음' },
        { name: 'Recall@k', description: '사용자가 선호한 전체 아이템 중 추천된 K개에 포함된 아이템의 비율.', idealValue: '높을수록 좋음' }
      ]
    },
    'matrix_factorization': {
      recommendedLibraries: [
        { name: 'Surprise', description: 'SVD, SVD++, NMF 등 다양한 행렬 분해 알고리즘을 쉽게 실험하고 평가할 수 있음.', url: 'https://surprise.readthedocs.io/' },
        { name: 'Implicit', description: '암묵적 피드백(클릭, 조회) 데이터에 특화된 ALS 등의 행렬 분해 알고리즘을 제공.', url: 'https://github.com/benfred/implicit/' }
      ],
      prototypingSteps: [
        'Surprise 라이브러리를 사용하여 데이터 로드 및 분리',
        'SVD 알고리즘 객체 생성 (잠재 요인 수 등 하이퍼파라미터 설정)',
        '전체 학습 데이터로 모델 학습 (fit())',
        '특정 사용자-아이템 쌍의 평점 예측 (predict())',
        'Cross-validation으로 모델 성능 검증'
      ],
      evaluationMetrics: [
        { name: 'RMSE', description: '평점 예측 문제에서 가장 표준적인 정확도 지표.', idealValue: '낮을수록 좋음' },
        { name: 'MAE', description: 'RMSE와 함께 사용되는 예측 정확도 지표.', idealValue: '낮을수록 좋음' }
      ]
    },
    'deep_learning': {
      recommendedLibraries: [
        { name: 'TensorFlow Recommenders (TFRS)', description: 'Google에서 만든 추천 시스템 라이브러리. Two-tower, DCN 등 최신 딥러닝 모델을 쉽게 구축 가능.', url: 'https://www.tensorflow.org/recommenders' },
        { name: 'PyTorch', description: '유연성이 높아 커스텀 딥러닝 추천 모델을 처음부터 구현하고 실험하기에 적합.', url: 'https://pytorch.org/' }
      ],
      prototypingSteps: [
        'Feature Engineering 및 데이터 파이프라인 구축 (tf.data)',
        '사용자/아이템 ID를 위한 Vocabulary 생성',
        'TFRS를 사용하여 Two-tower 모델 또는 Ranking 모델 정의',
        '모델 컴파일 (손실 함수, 옵티마이저 설정)',
        '모델 학습 (fit()) 및 평가 (evaluate())',
        'BruteForce 레이어를 사용해 Top-K 추천 인덱스 생성'
      ],
      evaluationMetrics: [
        { name: 'AUC (Area Under the ROC Curve)', description: '모델이 긍정/부정 샘플을 얼마나 잘 구별하는지 나타내는 지표. (Ranking 품질)', idealValue: '높을수록 좋음' },
        { name: 'LogLoss', description: '예측 확률의 정확도를 측정하는 지표. (Classification 품질)', idealValue: '낮을수록 좋음' },
        { name: 'NDCG@k (Normalized Discounted Cumulative Gain)', description: '추천 목록의 순서까지 고려하는 Top-K 추천의 정확도 지표.', idealValue: '높을수록 좋음' }
      ]
    },
    'hybrid': {
      recommendedLibraries: [
        { name: 'LightFM', description: 'CF와 콘텐츠 기반의 장점을 결합한 하이브리드 모델을 쉽게 구현할 수 있는 라이브러리.', url: 'https://github.com/lyst/lightfm' },
        { name: 'TensorFlow Recommenders', description: '다양한 특성(사용자, 아이템, 컨텍스트)을 결합하는 Feature-combination 하이브리드 모델 구축에 용이.', url: 'https://www.tensorflow.org/recommenders' }
      ],
      prototypingSteps: [
        '각 추천 모델(CF, 콘텐츠 기반 등)을 독립적으로 학습',
        '각 모델의 예측 점수를 생성',
        '예측 점수를 결합하는 전략 수립 (e.g., 가중 평균, 스위칭)',
        '앙상블 모델의 성능을 검증 데이터셋으로 평가',
        '최적의 가중치 또는 스위칭 규칙 탐색'
      ],
      evaluationMetrics: [
        { name: 'Precision@k / Recall@k', description: '최종 추천 목록의 정확도를 측정.', idealValue: '높을수록 좋음' },
        { name: 'Coverage', description: '전체 아이템 중 추천 가능한 아이템의 비율. 하이브리드를 통해 개선되는지 확인.', idealValue: '높을수록 좋음' },
        { name: 'Serendipity', description: '사용자가 예상치 못했지만 만족하는 추천의 정도를 측정.', idealValue: '높을수록 좋음' }
      ]
    },
    'bandit': {
      recommendedLibraries: [
        { name: 'Vowpal Wabbit', description: 'Microsoft에서 개발한 고성능 머신러닝 시스템. Contextual Bandit 문제를 풀기에 최적화되어 있음.', url: 'https://vowpalwabbit.org/' },
        { name: 'NumPy / SciPy', description: 'Epsilon-Greedy, UCB, Thompson Sampling 등 간단한 밴딧 알고리즘을 직접 구현하고 시뮬레이션하는 데 사용.', url: 'https://numpy.org/' }
      ],
      prototypingSteps: [
        '문제 정의 (Arms: 아이템, Reward: 클릭/구매)',
        '알고리즘 선택 (e.g., Thompson Sampling)',
        '각 Arm의 보상 분포 초기화 (e.g., Beta 분포)',
        '시뮬레이션 루프: Arm 선택 -> 보상 관찰 -> 분포 업데이트',
        '누적 보상 및 후회(Regret) 계산',
        '실제 로그 데이터를 이용한 오프라인 평가 (Replay 방식)'
      ],
      evaluationMetrics: [
        { name: 'CTR (Click-Through Rate)', description: '온라인 환경에서 가장 직접적인 성능 지표. 밴딧이 얼마나 효율적으로 클릭을 유도하는지 보여줌.', idealValue: '높을수록 좋음' },
        { name: 'Cumulative Regret', description: '오프라인 시뮬레이션에서 사용. 최적의 선택 대비 얼마나 손해를 보았는지를 측정.', idealValue: '낮을수록 좋음' }
      ]
    },
    'sequence': {
      recommendedLibraries: [
        { name: 'TensorFlow / PyTorch', description: 'RNN, LSTM, Transformer 등 시퀀스 모델을 직접 구현하기 위한 필수 라이브러리.', url: 'https://www.tensorflow.org/' },
        { name: 'TFRS (TensorFlow Recommenders)', description: '시퀀스 데이터를 다루는 모델링 유틸리티와 가이드를 일부 제공.', url: 'https://www.tensorflow.org/recommenders' }
      ],
      prototypingSteps: [
        '사용자 행동 로그를 세션 기반 시퀀스로 전처리',
        '아이템 ID를 임베딩 레이어에 매핑',
        'GRU 또는 Transformer 인코더 레이어로 시퀀스 패턴 학습',
        '다음 아이템을 예측하는 출력 레이어 설계',
        'Next-item prediction 방식으로 모델 학습 및 평가'
      ],
      evaluationMetrics: [
        { name: 'HR@k (Hit Rate)', description: '다음 아이템이 추천 목록 K개 안에 포함되었는지 여부.', idealValue: '높을수록 좋음' },
        { name: 'MRR (Mean Reciprocal Rank)', description: '정답 아이템의 순위의 역수 평균. 순위가 높을수록 점수가 높음.', idealValue: '높을수록 좋음' }
      ]
    },
    'graph_based': {
      recommendedLibraries: [
        { name: 'PyTorch Geometric (PyG)', description: 'PyTorch 기반의 그래프 신경망 라이브러리. 다양한 GNN 레이어와 예제를 제공.', url: 'https://pytorch-geometric.readthedocs.io/' },
        { name: 'DGL (Deep Graph Library)', description: 'PyTorch, TensorFlow 등과 함께 사용할 수 있는 고성능 그래프 신경망 라이브러리.', url: 'https://www.dgl.ai/' }
      ],
      prototypingSteps: [
        '사용자-아이템 상호작용 데이터를 그래프 구조로 변환',
        'PyG 또는 DGL의 데이터 객체로 그래프 표현',
        'GNN 모델 정의 (e.g., GCN, GraphSAGE 레이어 사용)',
        'Link prediction 태스크로 모델 학습 (Negative sampling 필요)',
        '학습된 노드 임베딩을 사용하여 추천 목록 생성'
      ],
      evaluationMetrics: [
        { name: 'AUC for Link Prediction', description: '실제로 연결된 노드 쌍과 그렇지 않은 쌍을 얼마나 잘 구별하는지 평가.', idealValue: '높을수록 좋음' },
        { name: 'Precision@k / Recall@k', description: '최종 생성된 추천 목록의 정확도를 평가.', idealValue: '높을수록 좋음' }
      ]
    },
    'reinforcement_learning': {
      recommendedLibraries: [
        { name: 'Ray RLlib', description: '분산 강화학습을 위한 오픈소스 라이브러리. 다양한 RL 알고리즘을 지원하며 확장성이 뛰어남.', url: 'https://docs.ray.io/en/latest/rllib/index.html' },
        { name: 'OpenAI Gym', description: '강화학습 환경을 만들고 테스트하기 위한 표준 도구. 추천 시뮬레이션 환경 구축에 사용.', url: 'https://gymnasium.farama.org/' }
      ],
      prototypingSteps: [
        '추천 환경(State, Action, Reward)을 OpenAI Gym 형태로 정의',
        '오프라인 로그 데이터를 이용한 시뮬레이터 구축',
        'RLlib을 사용하여 에이전트(DQN, PPO 등) 선택 및 설정',
        '시뮬레이션 환경에서 에이전트 학습',
        '학습된 정책(Policy)을 오프라인 데이터로 평가 (Off-policy evaluation)'
      ],
      evaluationMetrics: [
        { name: 'Cumulative Reward', description: '시뮬레이션 환경에서 에이전트가 에피소드 동안 얻은 누적 보상. 정책의 장기적 성능을 나타냄.', idealValue: '높을수록 좋음' },
        { name: 'Off-policy Evaluation (OPE)', description: '실제 서비스에 적용하기 전, 과거 로그 데이터를 이용해 새로운 정책의 성능을 안전하게 추정.', idealValue: '높을수록 좋음' }
      ]
    }
  };
