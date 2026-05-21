import { useState } from 'react';

// ─────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────
const C = {
  bg: '#08080a',
  surface: '#111114',
  surfaceHover: '#17171b',
  border: '#222226',
  borderHover: '#38383f',
  accent: '#4ade80',
  accentDim: '#0d2318',
  accentMid: '#14532d',
  text: '#f0f0f2',
  muted: '#6b6b72',
  sub: '#9898a0',
  warn: '#fbbf24',
  danger: '#f87171',
  blue: '#60a5fa',
  purple: '#a78bfa',
  coral: '#fb923c',
};
const SANS = "'DM Sans', sans-serif";
const MONO = "'DM Mono', monospace";
const sc = (s) => (s >= 75 ? C.accent : s >= 55 ? C.warn : C.danger);

// ─────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────
const QUESTIONS = [
  {
    id: 'q1',
    type: 'choice',
    label: '締め切り前日に重大なミスを発見しました。あなたはどうしますか？',
    options: [
      'すぐに上司に報告し、対応策を一緒に考える',
      '自分で原因を特定してから報告する',
      '残業してでも自分で修正を試みる',
      'チームメンバーに相談して分担する',
    ],
  },
  {
    id: 'q2',
    type: 'choice',
    label: 'あなたが最も力を発揮できる職場環境はどちらですか？',
    options: [
      '指示・役割が明確で、手順が整っている環境',
      '自分で考えて自律的に動ける環境',
      'チームで議論しながら進める環境',
      '成果で評価される競争的な環境',
    ],
  },
  {
    id: 'q3',
    type: 'short',
    label: '一緒に働きたくない人のタイプを正直に教えてください。（50字以内）',
    max: 50,
  },
  {
    id: 'q4',
    type: 'text',
    label:
      'うまくいかなかった経験とその理由を具体的に教えてください。（150字以内）',
    max: 150,
  },
  {
    id: 'q5',
    type: 'text',
    label: 'なぜこの会社に応募したか、本音で教えてください。（150字以内）',
    max: 150,
  },
];

const SAMPLE_CANDIDATES = [
  {
    id: 1,
    name: '山田 太郎',
    initial: '山',
    color: C.accent,
    univ: '早稲田大学',
    faculty: '商学部',
    resumeText:
      '営業インターン6ヶ月。体育会テニス部副部長として20名を統率。Excel・PowerPoint実務経験あり。TOEIC 720点。接客アルバイトでリーダー担当。',
    answers: {
      q1: 0,
      q2: 0,
      q3: '言い訳が多く、ミスを他人のせいにする人。自分の行動に責任を持てない人とは一緒に働くのが難しいです。',
      q4: '大学2年のゼミ発表で準備不足により質疑応答に答えられなかった。原因は自分のリサーチ不足であり、以降は発表前に想定問答を必ず作るようにした。',
      q5: '御社の営業スタイルが顧客ファーストである点に共感しました。インターンで感じた『売るのではなく解決する』という姿勢を本職でも実践したいです。',
    },
    requiredKeywords: ['営業', 'インターン', 'Excel', 'コミュニケーション'],
    preferredKeywords: ['TOEIC', 'リーダー', '英語'],
    qualifications: ['TOEIC720'],
  },
  {
    id: 2,
    name: '鈴木 花子',
    initial: '鈴',
    color: C.blue,
    univ: '慶應義塾大学',
    faculty: '経済学部',
    resumeText:
      'マーケティング会社でインターン3ヶ月。PythonとTableauでデータ分析の実務経験あり。日商簿記2級取得。英語ビジネスレベル（海外留学経験）。',
    answers: {
      q1: 0,
      q2: 1,
      q3: '感情的になりやすく、論理的な議論ができない人。意見が違うときに怒り出す人とは建設的な仕事ができません。',
      q4: 'インターン中に担当した分析レポートが経営会議で却下された。原因は現場の実情を無視した数字だけの結論だったため。以後はデータと定性情報を組み合わせるよう意識している。',
      q5: 'データドリブンな意思決定を推進している企業文化に惹かれました。私の分析スキルを活かして、現場レベルで意思決定の質を上げる仕事がしたいと思っています。',
    },
    requiredKeywords: [
      'インターン',
      'データ分析',
      'Excel',
      'コミュニケーション',
      '営業',
    ],
    preferredKeywords: ['Python', '英語', 'リーダー', 'TOEIC'],
    qualifications: ['簿記2級', '英語ビジネス'],
  },
  {
    id: 3,
    name: '田中 一郎',
    initial: '田',
    color: C.purple,
    univ: '東京大学',
    faculty: '法学部',
    resumeText:
      '学生団体代表として50名のチームを統率。全国ビジネスコンテスト優勝。カナダへ1年間交換留学。ゼミ長として研究発表を牽引。',
    answers: {
      q1: 1,
      q2: 1,
      q3: '主体性がなく、指示待ちの姿勢が強い人。自分で考える気持ちがない人とはチームの生産性が上がりません。',
      q4: '学生団体の運営で、自分のビジョンを一方的に押し付けてメンバーが離れた経験があります。リーダーシップは共感から生まれると学び、以降は傾聴を最優先にしています。',
      q5: '正直に言うと、御社の事業規模と成長率が魅力です。ただ、それ以上に法律知識とビジネス感覚の両方を活かせる環境を探しており、御社のリーガルテック事業がその答えだと思っています。',
    },
    requiredKeywords: ['リーダー', 'コミュニケーション', '営業'],
    preferredKeywords: ['英語', '海外', 'マネジメント'],
    qualifications: ['海外留学', 'ビジネスコンテスト優勝'],
  },
];

// ─────────────────────────────────────────────
// SCORING
// ─────────────────────────────────────────────
function calcScore(c, w, jobText) {
  const text = c.resumeText.toLowerCase();
  const job = jobText.toLowerCase();
  const reqM = c.requiredKeywords.filter(
    (k) => text.includes(k) || job.includes(k)
  );
  const prefM = c.preferredKeywords.filter((k) => text.includes(k));
  const req =
    c.requiredKeywords.length > 0
      ? (reqM.length / c.requiredKeywords.length) * w.required
      : w.required * 0.5;
  const pref =
    c.preferredKeywords.length > 0
      ? (prefM.length / c.preferredKeywords.length) * w.preferred
      : w.preferred * 0.4;
  const other = Math.min(w.other, c.qualifications.length * (w.other / 2));

  const q3len = (c.answers.q3 || '').length;
  const q4len = (c.answers.q4 || '').length;
  const q5len = (c.answers.q5 || '').length;
  const qScore = Math.min(
    100,
    20 +
      Math.min(25, q3len * 0.4) +
      Math.min(30, q4len * 0.2) +
      Math.min(25, q5len * 0.25)
  );

  const innerWords = ['自分', '反省', '原因', '学んだ', '気づ', '成長', '改善'];
  const outerWords = ['環境', '他人', '運', '仕方ない', 'せいで'];
  const allText = [c.answers.q3, c.answers.q4, c.answers.q5].join('');
  const innerCount = innerWords.filter((w) => allText.includes(w)).length;
  const outerCount = outerWords.filter((w) => allText.includes(w)).length;
  const attribution =
    innerCount >= 3 ? '内部寄り' : outerCount >= 2 ? '外部寄り' : 'バランス型';
  const sincerity = q5len > 80 ? '高' : q5len > 40 ? '中' : '低';

  return {
    resume: Math.min(100, Math.round(req + pref + other)),
    question: Math.round(qScore),
    total: Math.min(100, Math.round((req + pref + other) * 0.6 + qScore * 0.4)),
    breakdown: {
      required: Math.round(req),
      preferred: Math.round(pref),
      other: Math.round(other),
    },
    matched: c.requiredKeywords.filter((k) => text.includes(k)),
    gaps: c.requiredKeywords.filter((k) => !text.includes(k)),
    psychology: {
      attribution,
      sincerity,
      motivation: innerCount >= 2 ? '内発的' : '外発的',
    },
  };
}

// ─────────────────────────────────────────────
// UI ATOMS
// ─────────────────────────────────────────────
const Avatar = ({ initial, color, size = 40 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      flexShrink: 0,
      background: color + '20',
      border: `1px solid ${color}40`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.36,
      fontWeight: 700,
      color,
      fontFamily: SANS,
    }}
  >
    {initial}
  </div>
);

const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 12,
      padding: '1.25rem 1.5rem',
      marginBottom: 12,
      ...style,
    }}
  >
    {children}
  </div>
);

const Lbl = ({ children }) => (
  <div
    style={{
      fontSize: 11,
      color: C.muted,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      marginBottom: 8,
      fontFamily: MONO,
    }}
  >
    {children}
  </div>
);

const Btn = ({ children, onClick, disabled, ghost, small }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      padding: small ? '7px 16px' : '10px 24px',
      borderRadius: 8,
      border: ghost ? `1px solid ${C.border}` : 'none',
      background: ghost ? 'transparent' : disabled ? C.border : C.accent,
      color: ghost ? C.sub : disabled ? C.muted : '#08080a',
      fontFamily: SANS,
      fontSize: small ? 13 : 14,
      fontWeight: 600,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'opacity 0.15s',
    }}
  >
    {children}
  </button>
);

const Bar = ({ value, color, height = 5 }) => (
  <div
    style={{
      height,
      background: C.border,
      borderRadius: 99,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        height: '100%',
        width: `${value}%`,
        background: color || sc(value),
        borderRadius: 99,
        transition: 'width 0.5s ease',
      }}
    />
  </div>
);

const Tag = ({ children, color }) => (
  <span
    style={{
      fontSize: 11,
      padding: '2px 9px',
      borderRadius: 99,
      fontFamily: MONO,
      background: (color || C.accent) + '18',
      color: color || C.accent,
      border: `1px solid ${color || C.accent}33`,
    }}
  >
    {children}
  </span>
);

// ─────────────────────────────────────────────
// MODE SWITCHER
// ─────────────────────────────────────────────
function ModeSwitcher({ mode, setMode, adminReady }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 4,
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 10,
        padding: 3,
      }}
    >
      {[
        ['applicant', '求職者'],
        ['admin', '採用担当者'],
      ].map(([key, label]) => (
        <button
          key={key}
          onClick={() => setMode(key)}
          style={{
            padding: '6px 16px',
            borderRadius: 7,
            border: 'none',
            background: mode === key ? C.accent : 'transparent',
            color: mode === key ? '#08080a' : C.sub,
            fontFamily: SANS,
            fontSize: 13,
            fontWeight: mode === key ? 700 : 400,
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// APPLICANT FLOW
// ─────────────────────────────────────────────
function ApplicantFlow({ onSubmit }) {
  const [step, setStep] = useState(0);
  const [resumeName, setResumeName] = useState('');
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) setResumeName(f.name);
  };

  const validateQ = () => {
    const errs = {};
    QUESTIONS.forEach((q) => {
      if (q.type === 'choice' && answers[q.id] === undefined)
        errs[q.id] = '選択してください';
      if (
        (q.type === 'short' || q.type === 'text') &&
        q.max &&
        (answers[q.id] || '').length > q.max
      ) {
        errs[q.id] = `${q.max}字以内で入力してください`;
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validateQ()) return;
    onSubmit();
    setStep(3);
  };

  if (step === 0)
    return (
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', padding: '40px 0 32px' }}>
          <div
            style={{
              fontSize: 13,
              color: C.accent,
              fontFamily: MONO,
              marginBottom: 12,
              letterSpacing: '0.1em',
            }}
          >
            MIERU SCREENING
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: C.text,
              marginBottom: 12,
            }}
          >
            応募フォーム
          </div>
          <div
            style={{
              fontSize: 15,
              color: C.sub,
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            履歴書のアップロードと5つの設問にお答えください。
            <br />
            所要時間の目安は
            <strong style={{ color: C.text }}>約10〜15分</strong>です。
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBottom: 32,
              textAlign: 'left',
            }}
          >
            {[
              '履歴書PDF（1ファイル）',
              '選択式設問 2問',
              '短答式設問 1問',
              '記述式設問 2問',
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: C.accentDim,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    color: C.accent,
                    fontFamily: MONO,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <span style={{ fontSize: 13, color: C.sub }}>{t}</span>
              </div>
            ))}
          </div>
          <Btn onClick={() => setStep(1)}>応募を開始する →</Btn>
        </div>
      </div>
    );

  if (step === 1)
    return (
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <StepHeader
          n="1"
          title="履歴書のアップロード"
          sub="PDFファイルをアップロードしてください"
          total={2}
        />
        <Card>
          <Lbl>履歴書PDF</Lbl>
          <label
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1.5px dashed ${resumeName ? C.accentMid : C.border}`,
              borderRadius: 10,
              padding: '32px 20px',
              cursor: 'pointer',
              background: resumeName ? C.accentDim : 'transparent',
              transition: 'all 0.15s',
            }}
          >
            <input
              type="file"
              accept=".pdf"
              onChange={handleFile}
              style={{ display: 'none' }}
            />
            <div style={{ fontSize: 28, marginBottom: 10 }}>📄</div>
            {resumeName ? (
              <div style={{ fontSize: 14, color: C.accent, fontWeight: 600 }}>
                {resumeName}
              </div>
            ) : (
              <>
                <div style={{ fontSize: 14, color: C.sub, marginBottom: 4 }}>
                  クリックしてPDFを選択
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>
                  または、ファイルをここにドロップ
                </div>
              </>
            )}
          </label>
          {!resumeName && (
            <button
              onClick={() => setResumeName('履歴書_サンプル.pdf')}
              style={{
                marginTop: 10,
                width: '100%',
                padding: '8px',
                borderRadius: 8,
                border: `1px solid ${C.border}`,
                background: 'transparent',
                color: C.muted,
                fontSize: 12,
                cursor: 'pointer',
                fontFamily: SANS,
              }}
            >
              デモ用：サンプル履歴書を使用する
            </button>
          )}
        </Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 16,
          }}
        >
          <Btn ghost onClick={() => setStep(0)}>
            ← 戻る
          </Btn>
          <Btn onClick={() => setStep(2)} disabled={!resumeName}>
            設問へ進む →
          </Btn>
        </div>
      </div>
    );

  if (step === 2)
    return (
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <StepHeader
          n="2"
          title="設問への回答"
          sub="すべての設問にお答えください"
          total={2}
        />
        {QUESTIONS.map((q, qi) => (
          <Card key={q.id}>
            <div
              style={{
                display: 'flex',
                gap: 10,
                marginBottom: 12,
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: C.accentDim,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  color: C.accent,
                  fontFamily: MONO,
                  flexShrink: 0,
                }}
              >
                Q{qi + 1}
              </div>
              <div style={{ fontSize: 14, color: C.text, lineHeight: 1.7 }}>
                {q.label}
              </div>
            </div>

            {q.type === 'choice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {q.options.map((opt, oi) => (
                  <label
                    key={oi}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      border: `1px solid ${
                        answers[q.id] === oi ? C.accentMid : C.border
                      }`,
                      background:
                        answers[q.id] === oi ? C.accentDim : 'transparent',
                      borderRadius: 8,
                      cursor: 'pointer',
                      transition: 'all 0.1s',
                    }}
                  >
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        flexShrink: 0,
                        border: `1.5px solid ${
                          answers[q.id] === oi ? C.accent : C.border
                        }`,
                        background:
                          answers[q.id] === oi ? C.accent : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {answers[q.id] === oi && (
                        <div
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: '#08080a',
                          }}
                        />
                      )}
                    </div>
                    <input
                      type="radio"
                      name={q.id}
                      value={oi}
                      checked={answers[q.id] === oi}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      style={{ display: 'none' }}
                    />
                    <span
                      style={{
                        fontSize: 13,
                        color: answers[q.id] === oi ? C.text : C.sub,
                      }}
                    >
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {(q.type === 'short' || q.type === 'text') && (
              <div>
                <textarea
                  value={answers[q.id] || ''}
                  onChange={(e) => {
                    const val = q.max
                      ? e.target.value.slice(0, q.max)
                      : e.target.value;
                    setAnswers((a) => ({ ...a, [q.id]: val }));
                  }}
                  rows={q.type === 'text' ? 5 : 3}
                  maxLength={q.max}
                  placeholder="ここに入力してください..."
                  style={{
                    width: '100%',
                    background: C.bg,
                    border: `1px solid ${errors[q.id] ? C.danger : C.border}`,
                    borderRadius: 8,
                    color: C.text,
                    fontFamily: SANS,
                    fontSize: 14,
                    padding: '10px 12px',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                    lineHeight: 1.8,
                    outline: 'none',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 4,
                  }}
                >
                  {errors[q.id] ? (
                    <span style={{ fontSize: 12, color: C.danger }}>
                      {errors[q.id]}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span
                    style={{
                      fontSize: 11,
                      fontFamily: MONO,
                      color:
                        q.max && (answers[q.id] || '').length >= q.max
                          ? C.warn
                          : C.muted,
                    }}
                  >
                    {(answers[q.id] || '').length}
                    {q.max ? `/${q.max}` : ''}字
                  </span>
                </div>
              </div>
            )}
          </Card>
        ))}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 16,
          }}
        >
          <Btn ghost onClick={() => setStep(1)}>
            ← 戻る
          </Btn>
          <Btn onClick={handleSubmit}>応募を送信する ✓</Btn>
        </div>
      </div>
    );

  return (
    <div style={{ maxWidth: 480, margin: '60px auto 0', textAlign: 'center' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: C.text,
          marginBottom: 10,
        }}
      >
        応募が完了しました
      </div>
      <div
        style={{
          fontSize: 14,
          color: C.sub,
          lineHeight: 1.8,
          marginBottom: 28,
        }}
      >
        書類審査の結果は1週間以内にご連絡いたします。
        <br />
        引き続きよろしくお願いいたします。
      </div>
      <Tag color={C.accent}>採用担当者タブで審査結果を確認できます</Tag>
    </div>
  );
}

function StepHeader({ n, title, sub, total }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          fontSize: 11,
          color: C.muted,
          fontFamily: MONO,
          marginBottom: 6,
        }}
      >
        STEP {n} / {total}
      </div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: C.text,
          marginBottom: 4,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 13, color: C.sub }}>{sub}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ADMIN FLOW
// ─────────────────────────────────────────────
const SAMPLE_JOB = `【職種】法人営業（新卒）

【必須要件】
・コミュニケーション能力が高い方
・営業またはインターン経験がある方
・Excelの基本操作ができる方

【歓迎要件】
・英語スキル（TOEIC 600点以上）
・リーダー経験のある方

【求める人物像】
主体性があり、チームで成果を出せる方`;

const INITIAL_WEIGHTS = { required: 60, preferred: 30, other: 10 };
const INITIAL_RESULTS = SAMPLE_CANDIDATES.map((c) => ({
  ...c,
  score: calcScore(c, INITIAL_WEIGHTS, SAMPLE_JOB),
}));

function AdminFlow({ submitted }) {
  const [aScreen, setAScreen] = useState(2);
  const [weights, setWeights] = useState(INITIAL_WEIGHTS);
  const [jobText, setJobText] = useState(SAMPLE_JOB);
  const [results, setResults] = useState(INITIAL_RESULTS);
  const [selected, setSelected] = useState(null);

  const runScreening = () => {
    setResults(
      SAMPLE_CANDIDATES.map((c) => ({
        ...c,
        score: calcScore(c, weights, jobText),
      }))
    );
    setAScreen(2);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      {!submitted && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: '#fbbf2412',
            border: '1px solid #fbbf2430',
            borderRadius: 10,
            padding: '10px 16px',
            marginBottom: 20,
          }}
        >
          <span style={{ fontSize: 16 }}>💡</span>
          <span style={{ fontSize: 13, color: C.warn }}>
            求職者タブから応募が完了すると、実際の候補者データでスクリーニングを実行できます。今はサンプルデータで動作確認できます。
          </span>
        </div>
      )}
      {/* サブナビ */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 28,
          borderBottom: `1px solid ${C.border}`,
          paddingBottom: 16,
        }}
      >
        {[
          ['比重設定', 0],
          ['求人票', 1],
          ['候補者一覧', 2],
          ['詳細', 3],
        ].map(([label, idx]) => (
          <button
            key={idx}
            onClick={() => idx < aScreen + 1 && setAScreen(idx)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: 'none',
              fontFamily: SANS,
              fontSize: 13,
              background: aScreen === idx ? C.accent : 'transparent',
              color:
                aScreen === idx ? '#08080a' : idx <= aScreen ? C.sub : C.muted,
              fontWeight: aScreen === idx ? 700 : 400,
              cursor: idx <= aScreen ? 'pointer' : 'not-allowed',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {aScreen === 0 && (
        <AdminWeights
          weights={weights}
          setWeights={setWeights}
          onNext={() => setAScreen(1)}
        />
      )}
      {aScreen === 1 && (
        <AdminJob
          jobText={jobText}
          setJobText={setJobText}
          onNext={runScreening}
          onBack={() => setAScreen(0)}
        />
      )}
      {aScreen === 2 && (
        <AdminRanking
          results={results}
          onSelect={(r) => {
            setSelected(r);
            setAScreen(3);
          }}
          onBack={() => setAScreen(1)}
        />
      )}
      {aScreen === 3 && selected && (
        <AdminDetail
          candidate={selected}
          weights={weights}
          onBack={() => setAScreen(2)}
        />
      )}
    </div>
  );
}

function AdminWeights({ weights, setWeights, onNext }) {
  const presets = [
    { label: 'デフォルト', w: { required: 60, preferred: 30, other: 10 } },
    { label: 'スキル重視', w: { required: 70, preferred: 20, other: 10 } },
    { label: '経験重視', w: { required: 50, preferred: 40, other: 10 } },
  ];
  const slide = (key, val) => {
    const v = parseInt(val);
    const others = Object.keys(weights).filter((k) => k !== key);
    const rem = 100 - v;
    const tot = others.reduce((s, k) => s + weights[k], 0);
    const nw = { ...weights, [key]: v };
    if (tot > 0) {
      const last = others[others.length - 1];
      others.slice(0, -1).forEach((k) => {
        nw[k] = Math.max(0, Math.round(rem * (weights[k] / tot)));
      });
      nw[last] = Math.max(
        0,
        rem - others.slice(0, -1).reduce((s, k) => s + nw[k], 0)
      );
    }
    setWeights(nw);
  };
  const items = [
    {
      key: 'required',
      label: '必須スキル充足',
      sub: '求人要件への合致度',
      color: C.accent,
    },
    {
      key: 'preferred',
      label: '推奨スキル',
      sub: 'あると望ましいスキル・経験',
      color: C.blue,
    },
    {
      key: 'other',
      label: '資格・その他',
      sub: '学歴はスコア非連動・参考表示のみ',
      color: C.purple,
    },
  ];
  return (
    <div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: C.text,
          marginBottom: 6,
        }}
      >
        スコア比重の設定
      </div>
      <div style={{ fontSize: 13, color: C.sub, marginBottom: 20 }}>
        採用方針に合わせて比重を調整してください。合計は常に100%です。
      </div>
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}
      >
        {presets.map((p) => {
          const active = JSON.stringify(weights) === JSON.stringify(p.w);
          return (
            <button
              key={p.label}
              onClick={() => setWeights(p.w)}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12,
                fontFamily: SANS,
                border: `1px solid ${active ? C.accent : C.border}`,
                background: active ? C.accentDim : 'transparent',
                color: active ? C.accent : C.muted,
                cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <Card key={item.key}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: C.text,
                  marginBottom: 2,
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>{item.sub}</div>
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: item.color,
                fontFamily: MONO,
                lineHeight: 1,
              }}
            >
              {weights[item.key]}
              <span style={{ fontSize: 14, opacity: 0.5 }}>%</span>
            </div>
          </div>
          <div
            style={{
              height: 4,
              background: C.border,
              borderRadius: 99,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${weights[item.key]}%`,
                background: item.color,
                borderRadius: 99,
                transition: 'width 0.1s',
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={80}
            step={1}
            value={weights[item.key]}
            onChange={(e) => slide(item.key, e.target.value)}
            style={{ width: '100%', accentColor: item.color }}
          />
        </Card>
      ))}
      <Card
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: 12, color: C.muted, fontFamily: MONO }}>
          TOTAL
        </span>
        <span
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: C.text,
            fontFamily: MONO,
          }}
        >
          {Object.values(weights).reduce((a, b) => a + b, 0)}%
        </span>
      </Card>
      <div
        style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}
      >
        <Btn onClick={onNext}>求人票を入力 →</Btn>
      </div>
    </div>
  );
}

function AdminJob({ jobText, setJobText, onNext, onBack }) {
  const sample = `【職種】法人営業（新卒）\n\n【必須要件】\n・コミュニケーション能力が高い方\n・営業またはインターン経験がある方\n・Excelの基本操作ができる方\n\n【歓迎要件】\n・英語スキル（TOEIC 600点以上）\n・リーダー経験のある方\n\n【求める人物像】\n主体性があり、チームで成果を出せる方`;
  return (
    <div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: C.text,
          marginBottom: 6,
        }}
      >
        求人票の入力
      </div>
      <div style={{ fontSize: 13, color: C.sub, marginBottom: 20 }}>
        AIが要件を自動抽出してスコアリングに使用します。
      </div>
      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Lbl>求人票テキスト</Lbl>
          <button
            onClick={() => setJobText(sample)}
            style={{
              padding: '4px 12px',
              borderRadius: 6,
              fontSize: 12,
              fontFamily: SANS,
              border: `1px solid ${C.border}`,
              background: 'transparent',
              color: C.sub,
              cursor: 'pointer',
            }}
          >
            サンプル挿入
          </button>
        </div>
        <textarea
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          placeholder="求人票テキストをここに貼り付けてください..."
          style={{
            width: '100%',
            minHeight: 200,
            background: C.bg,
            border: `1px solid ${C.border}`,
            borderRadius: 8,
            color: C.text,
            fontFamily: SANS,
            fontSize: 14,
            padding: '12px',
            resize: 'vertical',
            boxSizing: 'border-box',
            lineHeight: 1.8,
            outline: 'none',
          }}
        />
      </Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 16,
        }}
      >
        <Btn ghost onClick={onBack}>
          ← 戻る
        </Btn>
        <Btn onClick={onNext} disabled={!jobText.trim()}>
          スクリーニング実行 →
        </Btn>
      </div>
    </div>
  );
}

function AdminRanking({ results, onSelect, onBack }) {
  const sorted = [...results].sort((a, b) => b.score.total - a.score.total);
  const [hov, setHov] = useState(null);
  const medals = [
    { bg: '#fbbf2420', border: '#fbbf2450', color: '#fbbf24', label: '1st' },
    { bg: '#a1a1aa20', border: '#a1a1aa50', color: '#a1a1aa', label: '2nd' },
    { bg: '#92400e20', border: '#b4530950', color: '#b45309', label: '3rd' },
  ];
  return (
    <div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: C.text,
          marginBottom: 6,
        }}
      >
        候補者ランキング
      </div>
      <div style={{ fontSize: 13, color: C.sub, marginBottom: 20 }}>
        {results.length}
        名をスクリーニングしました。候補者をクリックで詳細を確認。
      </div>
      {sorted.map((r, i) => {
        const m = medals[i] || medals[2];
        return (
          <div
            key={r.id}
            onClick={() => onSelect(r)}
            onMouseEnter={() => setHov(r.id)}
            onMouseLeave={() => setHov(null)}
            style={{
              background: hov === r.id ? C.surfaceHover : C.surface,
              border: `1px solid ${i === 0 ? C.accentMid : C.border}`,
              borderRadius: 12,
              padding: '1.25rem 1.5rem',
              marginBottom: 10,
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 34,
                height: 20,
                borderRadius: 6,
                background: m.bg,
                border: `1px solid ${m.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: m.color,
                fontFamily: MONO,
                flexShrink: 0,
              }}
            >
              {m.label}
            </div>
            <Avatar initial={r.initial} color={r.color} size={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: C.text,
                  marginBottom: 3,
                }}
              >
                {r.name}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: 12, color: C.muted }}>
                  {r.univ} {r.faculty}
                </span>
                <Tag>参考情報</Tag>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 11,
                    color: C.muted,
                    marginBottom: 2,
                    fontFamily: MONO,
                  }}
                >
                  履歴書
                </div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: MONO,
                    color: sc(r.score.resume),
                  }}
                >
                  {r.score.resume}
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 11,
                    color: C.muted,
                    marginBottom: 2,
                    fontFamily: MONO,
                  }}
                >
                  設問
                </div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: MONO,
                    color: sc(r.score.question),
                  }}
                >
                  {r.score.question}
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 11,
                    color: C.muted,
                    marginBottom: 2,
                    fontFamily: MONO,
                  }}
                >
                  総合
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    fontFamily: MONO,
                    color: sc(r.score.total),
                  }}
                >
                  {r.score.total}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <div
        style={{ display: 'flex', justifyContent: 'flex-start', marginTop: 16 }}
      >
        <Btn ghost onClick={onBack}>
          ← 求人票を変更
        </Btn>
      </div>
    </div>
  );
}

function AdminDetail({ candidate, weights, onBack }) {
  const s = candidate.score;
  const psych = s.psychology;
  const attrColor =
    psych.attribution === '内部寄り'
      ? C.accent
      : psych.attribution === '外部寄り'
      ? C.danger
      : C.warn;
  const motColor = psych.motivation === '内発的' ? C.accent : C.warn;
  const sinColor =
    psych.sincerity === '高'
      ? C.accent
      : psych.sincerity === '中'
      ? C.warn
      : C.danger;

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: C.muted,
          cursor: 'pointer',
          fontSize: 13,
          padding: 0,
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          fontFamily: SANS,
        }}
      >
        ← 一覧に戻る
      </button>

      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Avatar
            initial={candidate.initial}
            color={candidate.color}
            size={52}
          />
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: C.text,
                marginBottom: 4,
              }}
            >
              {candidate.name}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 13, color: candidate.color }}>
                {candidate.univ} {candidate.faculty}
              </span>
              <Tag>参考情報・スコア非連動</Tag>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                fontFamily: MONO,
                color: sc(s.total),
                lineHeight: 1,
              }}
            >
              {s.total}
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>総合スコア</div>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            marginTop: 16,
          }}
        >
          {[
            ['履歴書スコア', s.resume, C.blue],
            ['設問スコア', s.question, C.purple],
          ].map(([lbl, val, col]) => (
            <div
              key={lbl}
              style={{
                background: C.bg,
                borderRadius: 8,
                padding: '12px 16px',
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: C.muted,
                  fontFamily: MONO,
                  marginBottom: 6,
                }}
              >
                {lbl}
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  fontFamily: MONO,
                  color: col,
                }}
              >
                {val}
              </div>
              <Bar value={val} color={col} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <Lbl>履歴書スコア内訳</Lbl>
        {[
          {
            key: 'required',
            label: '必須スキル充足',
            max: weights.required,
            color: C.accent,
          },
          {
            key: 'preferred',
            label: '推奨スキル',
            max: weights.preferred,
            color: C.blue,
          },
          {
            key: 'other',
            label: '資格・その他',
            max: weights.other,
            color: C.purple,
          },
        ].map((item) => (
          <div key={item.key} style={{ marginBottom: 14 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 13,
                marginBottom: 5,
              }}
            >
              <span style={{ color: C.sub }}>{item.label}</span>
              <span style={{ fontFamily: MONO, color: C.text }}>
                {s.breakdown[item.key]}
                <span style={{ color: C.muted }}>/{item.max}</span>
              </span>
            </div>
            <Bar
              value={
                item.max > 0 ? (s.breakdown[item.key] / item.max) * 100 : 0
              }
              color={item.color}
            />
          </div>
        ))}
      </Card>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <Card style={{ marginBottom: 0 }}>
          <Lbl>マッチした要件</Lbl>
          {s.matched.length > 0 ? (
            s.matched.map((k) => (
              <div
                key={k}
                style={{
                  fontSize: 13,
                  color: C.accent,
                  padding: '3px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                ✓ {k}
              </div>
            ))
          ) : (
            <div style={{ fontSize: 13, color: C.muted }}>なし</div>
          )}
        </Card>
        <Card style={{ marginBottom: 0 }}>
          <Lbl>不足・懸念点</Lbl>
          {s.gaps.length > 0 ? (
            s.gaps.map((k) => (
              <div
                key={k}
                style={{
                  fontSize: 13,
                  color: C.danger,
                  padding: '3px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                ✕ {k}
              </div>
            ))
          ) : (
            <div style={{ fontSize: 13, color: C.muted }}>なし</div>
          )}
        </Card>
      </div>

      <Card>
        <Lbl>心理プロファイル（参考）</Lbl>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 10,
          }}
        >
          {[
            {
              label: '帰属スタイル',
              value: psych.attribution,
              color: attrColor,
            },
            { label: '動機タイプ', value: psych.motivation, color: motColor },
            { label: '志望誠実度', value: psych.sincerity, color: sinColor },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: C.bg,
                borderRadius: 8,
                padding: '12px',
                border: `1px solid ${C.border}`,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: C.muted,
                  fontFamily: MONO,
                  marginBottom: 6,
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: item.color }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            fontSize: 11,
            color: C.muted,
            marginTop: 10,
            lineHeight: 1.6,
          }}
        >
          ※
          心理プロファイルは参考情報です。選考の判断材料としての利用はご自身の裁量でお願いします。
        </div>
      </Card>

      <Card>
        <Lbl>設問回答原文</Lbl>
        {QUESTIONS.map((q, qi) => (
          <div
            key={q.id}
            style={{
              marginBottom: 16,
              paddingBottom: 16,
              borderBottom:
                qi < QUESTIONS.length - 1 ? `1px solid ${C.border}` : 'none',
            }}
          >
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>
              Q{qi + 1}. {q.label}
            </div>
            {q.type === 'choice' ? (
              <div style={{ fontSize: 13, color: C.text }}>
                {q.options[candidate.answers[q.id]]}
              </div>
            ) : (
              <div style={{ fontSize: 13, color: C.sub, lineHeight: 1.8 }}>
                {candidate.answers[q.id]}
              </div>
            )}
          </div>
        ))}
      </Card>

      <Btn ghost onClick={onBack}>
        ← 一覧に戻る
      </Btn>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState('applicant');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: C.bg,
        fontFamily: SANS,
        color: C.text,
      }}
    >
      <div
        style={{
          borderBottom: `1px solid ${C.border}`,
          padding: '0 24px',
          height: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          background: C.bg,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 7,
              background: C.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 900,
              color: '#08080a',
            }}
          >
            M
          </div>
          <span
            style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.03em' }}
          >
            Mieru
          </span>
          <span style={{ fontSize: 11, color: C.muted, fontFamily: MONO }}>
            screening
          </span>
        </div>
        <ModeSwitcher mode={mode} setMode={setMode} adminReady={submitted} />
        {submitted && mode === 'applicant' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: C.accent,
              }}
            />
            <span style={{ fontSize: 12, color: C.accent, fontFamily: MONO }}>
              応募済み
            </span>
          </div>
        )}
        {!submitted && <div style={{ width: 80 }} />}
      </div>

      <div style={{ padding: '32px 20px 80px' }}>
        {mode === 'applicant' ? (
          <ApplicantFlow onSubmit={() => setSubmitted(true)} />
        ) : (
          <AdminFlow submitted={submitted} />
        )}
      </div>
    </div>
  );
}
