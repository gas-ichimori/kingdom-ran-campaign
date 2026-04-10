// ========================================
// クイズ設定ファイル
// 問題・選択肢・正解をここで管理します
// ========================================

export const QUIZ_CONFIG = {
  // 合格ライン（何問正解で動画解放するか）
  passingScore: 4,

  // 動画URL（YouTubeのURLをここに入れてください）
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",

  // 動画ページのメッセージ
  videoTitle: "限定映像が解放されました！",
  videoDescription: "おめでとうございます。天下統一への道が開かれました。",

  // ========================================
  // クイズ問題（2択）
  // correctId: "a" または "b"
  // ========================================
  questions: [
    {
      id: 1,
      question: "キングダム乱の舞台となっている時代はどれですか？",
      choices: [
        { id: "a", text: "江戸時代" },
        { id: "b", text: "春秋戦国時代" },
      ],
      correctId: "b",
    },
    {
      id: 2,
      question: "主人公の目指す目標はどれですか？",
      choices: [
        { id: "a", text: "最強の剣士になること" },
        { id: "b", text: "天下統一" },
      ],
      correctId: "b",
    },
    {
      id: 3,
      question: "キングダム乱のジャンルはどれですか？",
      choices: [
        { id: "a", text: "恋愛シミュレーション" },
        { id: "b", text: "戦略バトルRPG" },
      ],
      correctId: "b",
    },
    {
      id: 4,
      question: "ゲーム内で国を強化するために必要なものはどれですか？",
      choices: [
        { id: "a", text: "武将・資源・兵力" },
        { id: "b", text: "魔法の石" },
      ],
      correctId: "a",
    },
  ],
};
