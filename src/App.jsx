import { useState, useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import QuizPage from "./pages/QuizPage";
import VideoPage from "./pages/VideoPage";
import "./styles/App.css";

const PAGES = {
  LANDING: "landing",
  QUIZ: "quiz",
  VIDEO: "video",
};

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.LANDING);
  const [trackingData, setTrackingData] = useState({});

  // URLパラメータを取得して追跡データを保存
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.replace("#", "");

    const data = {
      campaignCode: params.get("c") || null,
      ref: params.get("ref") || null,
      utmSource: params.get("utm_source") || null,
      utmMedium: params.get("utm_medium") || null,
      utmCampaign: params.get("utm_campaign") || null,
      hash: hash || null,
      accessedAt: new Date().toISOString(),
      pageUrl: window.location.href,
    };

    setTrackingData(data);

    // ローカルストレージに保存
    const existing = JSON.parse(localStorage.getItem("campaign_visits") || "[]");
    existing.push(data);
    localStorage.setItem("campaign_visits", JSON.stringify(existing));

    console.log("[Tracking] アクセスデータ:", data);
  }, []);

  const goToQuiz = () => setCurrentPage(PAGES.QUIZ);
  const goToVideo = () => setCurrentPage(PAGES.VIDEO);
  const goToLanding = () => setCurrentPage(PAGES.LANDING);

  return (
    <div className="app">
      {currentPage === PAGES.LANDING && (
        <LandingPage onJoin={goToQuiz} trackingData={trackingData} />
      )}
      {currentPage === PAGES.QUIZ && (
        <QuizPage onPass={goToVideo} onBack={goToLanding} trackingData={trackingData} />
      )}
      {currentPage === PAGES.VIDEO && (
        <VideoPage onBack={goToLanding} trackingData={trackingData} />
      )}
    </div>
  );
}

export default App;
