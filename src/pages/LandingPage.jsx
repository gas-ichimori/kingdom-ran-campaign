import logo from "../img/logo.webp";
import kv from "../img/kv.webp";
import barKr from "../img/bar_kr.webp";
import h2Img from "../img/h2.webp";
import btnMain from "../img/btn_main.webp";
import bgOld from "../img/bg_old.webp";

function LandingPage({ onJoin }) {
  return (
    <div className="landing-page" style={{ backgroundImage: `url(${bgOld})`, backgroundRepeat: "repeat", backgroundSize: "auto" }}>

      {/* ヘッダー：ロゴ左上 */}
      <header className="lp-header">
        <img src={logo} alt="キングダム乱" className="lp-logo" />
      </header>

      {/* KV */}
      <div className="lp-kv">
        <img src={kv} alt="" className="lp-full-img" />
      </div>

      {/* バー */}
      <div className="lp-bar">
        <img src={barKr} alt="" className="lp-full-img" />
      </div>

      {/* セクション：キャンペーン概要 */}
      <section className="lp-section">
        <div className="lp-h2-wrap">
          <img src={h2Img} alt="" className="lp-full-img" />
          <span className="lp-h2-text">キャンペーン概要</span>
        </div>
        <div className="lp-box lp-box-overview">
          <p className="lp-box-lead">新リリース武将クイズキャンペーン！</p>
          <p>クイズに答えて『新武将』について詳しくなろう！</p>
          <p>参加すると、ゲーム内アイテムを全員にプレゼント！</p>
        </div>
      </section>

      {/* 参加するボタン */}
      <div className="lp-btn-wrap">
        <button className="lp-btn" onClick={onJoin}>
          <img src={btnMain} alt="" className="lp-btn-img" />
          <span className="lp-btn-text">参加する</span>
        </button>
      </div>

      {/* セクション：参加条件 */}
      <section className="lp-section lp-section-gap">
        <div className="lp-h2-wrap">
          <img src={h2Img} alt="" className="lp-full-img" />
          <span className="lp-h2-text">参加条件</span>
        </div>
        <div className="lp-box">
          <p>① 「参加する」ボタンからキャンペーンに参加</p>
          <p>② クイズに答えて全問正解を目指そう</p>
          <p>③ ゲーム内アイテムはキャンペーン終了後、配布いたします。</p>
        </div>
      </section>

      {/* キャンペーン期間 */}
      <section className="lp-section lp-section-gap">
        <div className="lp-h2-wrap">
          <img src={h2Img} alt="" className="lp-full-img" />
          <span className="lp-h2-text">キャンペーン期間</span>
        </div>
      </section>

      {/* 期間の枠 */}
      <div className="lp-section">
        <div className="lp-box lp-box-center">
          <p>開催中 〜 2026年3月25日14時まで</p>
        </div>
      </div>

      {/* 参加するボタン */}
      <div className="lp-btn-wrap">
        <button className="lp-btn" onClick={onJoin}>
          <img src={btnMain} alt="" className="lp-btn-img" />
          <span className="lp-btn-text">参加する</span>
        </button>
      </div>

      {/* セクション：注意事項 */}
      <section className="lp-section lp-section-gap">
        <div className="lp-h2-wrap">
          <img src={h2Img} alt="" className="lp-full-img" />
          <span className="lp-h2-text">注意事項</span>
        </div>
        <div className="lp-box lp-box-notes">
          <p>・本キャンペーンへの応募にはXアカウントが必要となります</p>
          <p>・Xの利用に関するご質問やお問い合わせ、応募受付の確認、賞品対象者についてのご質問にはお答えできません。あらかじめご了承ください</p>
          <p>・お客様のXアカウントに何らかの措置が発生した場合、当社は責任を負いかねますのであらかじめご了承ください。</p>
          <p>・インターネットの通信料、接続料は、お客様の負担となります</p>
          <p>・通信の際の接続トラブルについては、責任を負いかねますので、あらかじめご了承ください</p>
          <p>・本キャンペーンは、やむを得ない事情により中止または内容が変更になる場合がございますので、あらかじめご了承ください</p>
          <p>・本キャンペーンはX社が後援、支援、または運営するものではありません。</p>
        </div>
      </section>

      {/* フッター */}
      <footer className="lp-footer">
        <p>©原泰久／集英社・キングダム製作委員会　©でらゲー</p>
      </footer>

    </div>
  );
}

export default LandingPage;
