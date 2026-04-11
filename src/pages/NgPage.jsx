import logo from "../img/logo.webp";
import ngImg from "../img/ng.webp";
import barKr from "../img/bar_kr.webp";
import bgOld from "../img/bg_old.webp";
import btnMain from "../img/btn_main.webp";
import btnSub from "../img/btn_sub.webp";
import movieQ4 from "../img/movie_Q4.mp4";

function NgPage({ onRetry, onBack }) {
  const bgStyle = {
    backgroundImage: `url(${bgOld})`,
    backgroundRepeat: "repeat",
    backgroundSize: "auto",
  };

  return (
    <div className="qz-page" style={bgStyle}>

      {/* ヘッダー：ロゴ */}
      <header className="lp-header">
        <img src={logo} alt="キングダム乱" className="lp-logo" />
      </header>

      {/* ng画像 */}
      <div className="vp-ok">
        <img src={ngImg} alt="" className="lp-full-img" />
      </div>

      {/* バー */}
      <div className="vp-bar">
        <img src={barKr} alt="" className="lp-full-img" />
      </div>

      <div className="qz-container">

        {/* もう一度挑戦するボタン */}
        <div className="qz-btn-wrap">
          <button className="qz-btn" onClick={onRetry}>
            <img src={btnSub} alt="" className="qz-btn-img" />
            <span className="qz-btn-text">もう一度挑戦する</span>
          </button>
        </div>

        {/* 動画 */}
        <div className="vp-video-wrap">
          <video
            className="vp-video"
            src={movieQ4}
            controls
            playsInline
          />
        </div>

        {/* 説明テキスト */}
        <p className="vp-description">
          三國志の約400年前の春秋戦国時代の戦争を舞台としたキングダムの世界を、好みの武将や軍師と共に戦国の世を戦い抜こう！
        </p>

        {/* アプリダウンロードボタン */}
        <div className="qz-btn-wrap vp-btn-gap">
          <a
            className="qz-btn"
            href="https://app.adjust.com/1ed073r5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={btnMain} alt="" className="qz-btn-img" />
            <span className="qz-btn-text">アプリをダウンロード</span>
          </a>
        </div>

        {/* トップに戻るボタン */}
        <div className="qz-btn-wrap">
          <button className="qz-btn" onClick={onBack}>
            <img src={btnSub} alt="" className="qz-btn-img" />
            <span className="qz-btn-text">トップに戻る</span>
          </button>
        </div>

        {/* 著作権 */}
        <p className="qz-copyright">©原泰久／集英社・キングダム製作委員会　©でらゲー</p>
      </div>
    </div>
  );
}

export default NgPage;
