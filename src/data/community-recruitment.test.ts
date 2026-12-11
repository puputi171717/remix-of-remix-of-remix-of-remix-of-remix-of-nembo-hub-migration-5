import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { applicationWaUrl, buildApplicationMessage, careerLevels, careerNote, certificateMinimumActiveMonths, interestOptions, originOptions, originLabels, recommendedRegions, regionOptions } from "./community-recruitment";
import { NEMPO_WA_URL } from "../lib/contact";

const sample = {
  full_name: "Asep Sunandar",
  email: "asep@example.com",
  whatsapp: "085724981356",
  interest: "Videografer dan Fotographer",
  origin_type: "Kuliah",
  origin_name: "Universitas Garut",
  reason: "Suka motret acara kampus",
};

describe("formulir recruitment", () => {
  it("mensyaratkan minimal enam bulan aktif untuk sertifikat", () => {
    expect(certificateMinimumActiveMonths).toBe(6);
  });

  it("menyediakan jenjang karir yang dimulai setelah enam bulan", () => {
    expect(careerLevels.map((level) => level.step)).toEqual([1, 2, 3, 4]);
    expect(careerLevels[0]?.title).toBe("Anggota");
    expect(careerLevels[1]?.timing).toBe(`Setelah ${certificateMinimumActiveMonths} bulan`);
  });

  it("setiap jenjang punya nama, waktu, penjelasan, dan warna aksen yang terisi", () => {
    for (const level of careerLevels) {
      expect(level.title.trim().length).toBeGreaterThan(0);
      expect(level.timing.trim().length).toBeGreaterThan(0);
      expect(level.detail.trim().length).toBeGreaterThan(0);
      expect(level.accent).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(careerNote).toContain("keaktifan");
  });

  it("memetakan kategori pendaftar SMK, Kuliah, dan Fresh graduate ke nilai arsip yang tetap kompatibel", () => {
    expect(originOptions.map((value) => originLabels[value])).toEqual(["SMK", "Kuliah", "Fresh graduate"]);
  });
  it("menawarkan seluruh Jawa Barat, kota dan kabupaten bernama sama digabung", () => {
    expect(regionOptions).toHaveLength(20);
    expect(new Set(regionOptions).size).toBe(20);
    for (const gabungan of ["Bandung", "Bekasi", "Bogor", "Cirebon", "Sukabumi", "Tasikmalaya"]) {
      expect(regionOptions).toContain(gabungan);
      expect(regionOptions).not.toContain(`Kota ${gabungan}`);
      expect(regionOptions).not.toContain(`Kabupaten ${gabungan}`);
    }
    expect(regionOptions).toEqual(expect.arrayContaining(["Kabupaten Garut", "Kota Depok", "Kota Cimahi", "Kota Banjar"]));
  });

  it("menyatukan seluruh Bandung menjadi satu pilihan", () => {
    expect(regionOptions.filter((r) => r.includes("Bandung"))).toEqual(["Bandung"]);
  });

  it("menaruh wilayah rekomendasi paling atas", () => {
    expect([...recommendedRegions]).toEqual(["Bandung", "Bogor", "Tasikmalaya", "Kabupaten Sumedang", "Sukabumi", "Kabupaten Cianjur"]);
    expect(regionOptions.slice(0, recommendedRegions.length)).toEqual([...recommendedRegions]);
  });

  it.each([...regionOptions])("meneruskan wilayah %s ke pesan pendaftaran WhatsApp", (region) => {
    const url = new URL(applicationWaUrl({ ...sample, region }));
    expect(url.searchParams.get("text")?.split("\n")).toContain(`Wilayah Nempo Community: ${region}`);
  });

  it("pilihan minat persis seperti yang diminta", () => {
    expect([...interestOptions]).toEqual([
      "Designer",
      "Web Developer",
      "Content Creator",
      "Videografer dan Fotographer",
      "Marketing",
      "Public Relation",
      "Event Management",
    ]);
  });

  it("setiap minat punya kartu di halaman komunitas", () => {
    const src = readFileSync(resolve(process.cwd(), "src/pages/komunitas.tsx"), "utf8");
    for (const option of interestOptions) {
      expect(src.includes(`"${option}": {`) || src.includes(`${option}: {`)).toBe(true);
    }
  });

  it("pilihan asal persis: Sekolah, Kuliah, Umum", () => {
    expect([...originOptions]).toEqual(["Sekolah", "Kuliah", "Umum"]);
  });

  it("pesan WhatsApp memuat semua isian", () => {
    const msg = buildApplicationMessage(sample);
    expect(msg).toContain("Asep Sunandar");
    expect(msg).toContain("085724981356");
    expect(msg).toContain("asep@example.com");
    expect(msg).toContain("Asal: Kuliah — Universitas Garut");
    expect(msg).toContain("Minat: Videografer dan Fotographer");
    expect(msg).toContain("Cerita: Suka motret acara kampus");
  });

  it("fresh graduate tanpa nama asal tidak menambah tanda pisah", () => {
    const msg = buildApplicationMessage({ ...sample, origin_type: "Umum", origin_name: undefined });
    expect(msg).toContain("Asal: Fresh graduate");
    expect(msg).not.toContain("Asal: Fresh graduate —");
  });

  it("tanpa cerita opsional, pesan tidak menambah baris cerita", () => {
    const msg = buildApplicationMessage({ ...sample, reason: undefined });
    expect(msg).not.toContain("Cerita:");
  });

  it("tautan menuju WhatsApp resmi Nempo dengan pesan terisi", () => {
    const url = applicationWaUrl(sample);
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url);
    expect(decoded).toContain("Halo Nempo!");
    expect(decoded).toContain("Nama: Asep Sunandar");
    expect(decoded).toContain("Minat: Videografer dan Fotographer");
  });

  it("halaman recruitment tidak memakai ikon bintang", () => {
    const src = readFileSync(resolve(process.cwd(), "src/pages/recruitment.tsx"), "utf8");
    expect(src).not.toMatch(/\bSparkles\b/);
    expect(src).not.toMatch(/\bStar\b/);
    expect(src).not.toMatch(/lucide-(star|sparkles)/);
  });

  it("tombol kirim formulir mengarah ke WhatsApp", () => {
    const src = readFileSync(
      resolve(process.cwd(), "src/components/community-application-form.tsx"),
      "utf8",
    );
    expect(src).toContain("applicationWaUrl");
    expect(src).toContain("window.open(");
    expect(src).toContain("Kirim pendaftaran ke WhatsApp");
  });
});
