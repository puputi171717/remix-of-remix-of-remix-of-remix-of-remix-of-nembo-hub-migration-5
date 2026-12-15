import { festiveSeason } from "@/lib/festive-season";

const LIGHTS = Array.from({ length: 14 }, (_, i) => i);
const STARS = Array.from({ length: 18 }, (_, i) => i);

/** Kartu ucapan Natal & Tahun Baru di beranda; hanya tampil selama musimnya. */
export function FestiveGreeting() {
  const { active, newYear } = festiveSeason(new Date());
  if (!active) return null;
  return (
    <section aria-labelledby="festive-title" className="festive-card mx-4 mt-3 md:mx-auto md:mt-5 md:max-w-6xl">
      <div className="festive-lights" aria-hidden="true">
        {LIGHTS.map((i) => <span key={i} style={{ animationDelay: `${(i % 4) * 0.35}s` }} />)}
      </div>
      <div className="festive-stars" aria-hidden="true">
        {STARS.map((i) => <span key={i} style={{ left: `${(i * 53 + 7) % 100}%`, top: `${(i * 29 + 9) % 80}%`, animationDelay: `${(i % 6) * 0.4}s` }} />)}
      </div>
      <div className="festive-body">
        <div className="min-w-0">
          <p className="festive-eyebrow">Salam hangat dari Nempo</p>
          <h2 id="festive-title" className="festive-title">
            Selamat Natal <span className="festive-amp">&amp;</span>{" "}
            <span className="festive-shine">Tahun Baru {newYear}</span>
          </h2>
          <p className="festive-text">Semoga damai dan sukacita menyertai, dan tahun yang baru membawa cerita yang lebih seru.</p>
        </div>
        <svg className="festive-tree" viewBox="0 0 120 150" role="img" aria-label="Pohon Natal berhias lampu">
          <polygon className="festive-tree-star" points="60,4 64,15 76,15 66,22 70,34 60,26 50,34 54,22 44,15 56,15" />
          <polygon className="festive-tree-leaf" points="60,22 88,62 32,62" />
          <polygon className="festive-tree-leaf" points="60,46 98,96 22,96" />
          <polygon className="festive-tree-leaf" points="60,74 108,132 12,132" />
          <rect className="festive-tree-trunk" x="52" y="132" width="16" height="16" rx="2" />
          {[[50, 54], [70, 56], [42, 86], [62, 80], [82, 90], [30, 122], [54, 112], [76, 118], [94, 124]].map(([cx, cy], i) => (
            <circle key={i} className={`festive-bauble festive-bauble-${i % 3}`} cx={cx} cy={cy} r="4.5" style={{ animationDelay: `${(i % 3) * 0.5}s` }} />
          ))}
        </svg>
      </div>
    </section>
  );
}
