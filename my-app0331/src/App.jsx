import { useState } from "react"; // 리액트의 상태 관리 훅 불러오기

function VideoCard({ title, channel, views }) { // 개별 영상 카드 컴포넌트 (속성: 제목, 채널, 조회수)
  const [likes, setLikes] = useState(0); // 좋아요 수 상태
  const [clicks, setClicks] = useState(0); // 클릭 수 상태

  const handleCardClick = () => { // 카드 클릭 시 실행될 함수
    setClicks(clicks + 1); // 클릭 수 1 증가
  };

  const handleLikeClick = (event) => { // 좋아요 버튼 클릭 시 실행될 함수
    event.stopPropagation(); // 버튼 클릭이 카드로 퍼지는 것 방지 (중복)
    setLikes(likes + 1); // 좋아요 수 증가
  };

  return (
    <div
      onClick={handleCardClick} // 클릭 시 조회수 증가 연결
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        cursor: "pointer",
      }}
    >
      <h3 style={{ margin: "0 0 10px 0" }}>{title}</h3> {/* 제목 출력 */}
      <p>채널: {channel}</p> {/* 채널 이름 출력 */}
      <p>기본 조회수: {views}</p> {/* 조회수 출력 */}
      <p>클릭 수: {clicks}</p> {/* 클릭수 출력 */}
      <p>좋아요 수: {likes}</p> {/* 좋아요 수 출력 */}
      <button onClick={handleLikeClick}>👍 좋아요</button> {/* 좋아요 버튼 */}
    </div>
  );
}

function VideoList({ videos }) { // 영상 목록 렌더링
  return (
    <div>
      {videos.map((video, index) => ( // 배VideoCard로 변환
        <VideoCard
          key={index} // 고유 키값
          title={video.title} // 제목 전달
          channel={video.channel} // 채널 전달
          views={video.views} // 조회수 전달
        />
      ))}
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState("전체"); // 현재 선택된 필터 상태 (기본값 '전체')

  const videos = [ // 원본 영상 데이터
    { title: "리액트 기초 강의", channel: "코딩채널", views: 0, category: "공부" },
    { title: "자바스크립트 완벽 정리", channel: "개발자TV", views: 0, category: "자바스크립트" },
    { title: "프론트엔드 취업 로드맵", channel: "코딩랩", views: 0, category: "취업" },
    { title: "React Hooks 완전 정복", channel: "프론트엔드 마스터", views: 0, category: "공부" }
  ];

  const filteredVideos = // 필터링된 데이터 계산
    filter === "전체"
      ? videos // '전체'면 모든 영상 보여줌
      : videos.filter((video) => video.category === filter); // 카테고리가 필터와 일치하는 것만 추출

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        {/* 필터 변경 버튼들 */}
        <button onClick={() => setFilter("전체")}>전체</button>
        <button onClick={() => setFilter("공부")} style={{ marginLeft: "8px" }}>공부</button>
        <button onClick={() => setFilter("자바스크립트")} style={{ marginLeft: "8px" }}>자바스크립트</button>
        <button onClick={() => setFilter("취업")} style={{ marginLeft: "8px" }}>취업</button>
      </div>

      <p>현재 필터: <strong>{filter}</strong></p> {/* 현재 어떤 필터인지 텍스트 표시 */}
      <hr />

      {filteredVideos.length > 0 ? ( // 필터링된 결과가 있으면 목록 표시
        <VideoList videos={filteredVideos} />
      ) : ( // 결과가 없으면 안내 문구 표시
        <p>해당 카테고리의 영상이 없습니다.</p>
      )}
    </div>
  );
}

export default App;