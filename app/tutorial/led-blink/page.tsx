import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ledBlinkTutorial } from "@/data/tutorials";

export const metadata: Metadata = {
  title: ledBlinkTutorial?.title ?? "Tutorial LED Blink STM32",
  description:
    ledBlinkTutorial?.summary ??
    "Step-by-step tutorial menghidupkan dan mengedipkan LED pada STM32F401 Black Pill menggunakan GPIO Output dan HAL_Delay.",
};

const gpioInitCode = `/* USER CODE BEGIN MX_GPIO_Init_2 */
__HAL_RCC_GPIOC_CLK_ENABLE();
HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_SET);

GPIO_InitStruct.Pin = GPIO_PIN_13;
GPIO_InitStruct.Mode = GPIO_MODE_OUTPUT_PP;
GPIO_InitStruct.Pull = GPIO_NOPULL;
GPIO_InitStruct.Speed = GPIO_SPEED_FREQ_LOW;
HAL_GPIO_Init(GPIOC, &GPIO_InitStruct);
/* USER CODE END MX_GPIO_Init_2 */`;

const fullMainCode = `/* USER CODE BEGIN Header */
/**
  ******************************************************************************
  * @file           : main.c
  * @brief          : Main program body — LED Blink Tutorial
  ******************************************************************************
  */
/* USER CODE END Header */
/* Includes ------------------------------------------------------------------*/
#include "main.h"

/* USER CODE BEGIN 0 */

/* USER CODE END 0 */

int main(void)
{
  HAL_Init();

  SystemClock_Config();

  MX_GPIO_Init();

  /* USER CODE BEGIN 2 */

  /* USER CODE END 2 */

  while (1)
  {
    /* USER CODE BEGIN 3 */
    HAL_GPIO_TogglePin(GPIOA,
        GPIO_PIN_1 | GPIO_PIN_2 | GPIO_PIN_4
        | GPIO_PIN_5 | GPIO_PIN_7);
    HAL_GPIO_TogglePin(GPIOC, GPIO_PIN_13);
    HAL_Delay(500);
    /* USER CODE END 3 */
  }
}`;

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function StepNumber({ n }: { n: number }) {
  return <span className="tutStepNum">{String(n).padStart(2, "0")}</span>;
}

function CodeBlock({ code, filename }: { code: string; filename?: string }) {
  return (
    <div className="tutCode">
      {filename && <div className="tutCodeHeader">{filename}</div>}
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return <div className="tutInfo">{children}</div>;
}

function WarnBox({ children }: { children: React.ReactNode }) {
  return <div className="tutWarn">{children}</div>;
}

function PinTable() {
  const pins = [
    { pin: "PA1", fungsi: "GPIO_Output", led: "LED 1" },
    { pin: "PA2", fungsi: "GPIO_Output", led: "LED 2" },
    { pin: "PA4", fungsi: "GPIO_Output", led: "LED 3" },
    { pin: "PA5", fungsi: "GPIO_Output", led: "LED 4" },
    { pin: "PA7", fungsi: "GPIO_Output", led: "LED 5" },
    { pin: "PC13", fungsi: "GPIO_Output (user code)", led: "Built-in Blue LED" },
  ];
  return (
    <div className="tutTableWrap">
      <table className="tutTable">
        <thead>
          <tr>
            <th>Pin</th>
            <th>Fungsi</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {pins.map((p) => (
            <tr key={p.pin}>
              <td><code>{p.pin}</code></td>
              <td>{p.fungsi}</td>
              <td>{p.led}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LedBlinkTutorial() {
  return (
    <div className="pageWrapper">
      <SiteHeader ctaHref="/tutorial" ctaLabel="Hub Tutorial" />

      <main className="tutMain">
        <div className="container">
          <div className="tutBackRow">
            <Link href="/tutorial" className="tutBack">
              <ChevronIcon /> Kembali ke Hub Tutorial
            </Link>
            <Link href="/" className="tutBack tutBackSecondary">
              Beranda
            </Link>
          </div>

          <div className="tutHero">
            <p className="eyebrow">Tutorial</p>
            <h1 className="tutTitle">{ledBlinkTutorial?.title ?? "LED Blink pada STM32"}</h1>
            <p className="tutSubtitle">
              {ledBlinkTutorial?.summary ??
                "Panduan lengkap step-by-step menghidupkan dan mengedipkan 5 LED pada STM32F401CCUx (Black Pill) menggunakan GPIO Output dan HAL_Delay."}
            </p>
            <div className="tutMeta">
              <span>Level: {ledBlinkTutorial?.level ?? "Pemula"}</span>
              <span className="tutMetaDot" />
              <span>Board: {ledBlinkTutorial?.board ?? "STM32F401CCUx"}</span>
              <span className="tutMetaDot" />
              <span>Durasi: {ledBlinkTutorial?.readTime ?? "12 menit"}</span>
            </div>
          </div>

          <div className="tutToc">
            <p className="tutTocTitle">Daftar Isi</p>
            <ol className="tutTocList">
              <li><a href="#persiapan">Persiapan</a></li>
              <li><a href="#buat-project">Buat Project Baru</a></li>
              <li><a href="#rcc">Konfigurasi RCC (Clock Source)</a></li>
              <li><a href="#sys">Konfigurasi SYS (Debug)</a></li>
              <li><a href="#gpio">Konfigurasi GPIO Output</a></li>
              <li><a href="#clock-tree">Atur Clock Configuration</a></li>
              <li><a href="#generate">Generate Code</a></li>
              <li><a href="#kode">Tulis Kode LED Blink</a></li>
              <li><a href="#build">Build dan Flash</a></li>
              <li><a href="#hasil">Hasil Akhir</a></li>
            </ol>
          </div>

          {/* ── Step 1 ── */}
          <section className="tutStep" id="persiapan">
            <StepNumber n={1} />
            <h2>Persiapan</h2>
            <p>Sebelum memulai, pastikan Anda memiliki:</p>
            <div className="tutCheckList">
              <label><input type="checkbox" readOnly /> STM32F401CCUx Black Pill board</label>
              <label><input type="checkbox" readOnly /> ST-Link V2 programmer</label>
              <label><input type="checkbox" readOnly /> STM32CubeIDE terinstall (sudah termasuk STM32CubeMX)</label>
              <label><input type="checkbox" readOnly /> 5 buah LED + resistor 220–470&#8486; masing-masing</label>
              <label><input type="checkbox" readOnly /> Breadboard dan kabel jumper</label>
            </div>

            <h3>Rangkaian Hardware</h3>
            <p>Hubungkan setiap LED dari pin ke GND melalui resistor:</p>
            <CodeBlock code={`PA1 ──┤ LED ├── R(330Ω) ── GND
PA2 ──┤ LED ├── R(330Ω) ── GND
PA4 ──┤ LED ├── R(330Ω) ── GND
PA5 ──┤ LED ├── R(330Ω) ── GND
PA7 ──┤ LED ├── R(330Ω) ── GND

Pin → Anoda(+) LED → Katoda(-) LED → Resistor → GND`} filename="wiring-diagram.txt" />
            <InfoBox>
              <strong>Catatan:</strong> LED bawaan Black Pill ada di pin <code>PC13</code> dan bersifat <strong>active-low</strong> (nyala saat pin LOW). Kita akan menambahkannya juga di kode.
            </InfoBox>
          </section>

          {/* ── Step 2 ── */}
          <section className="tutStep" id="buat-project">
            <StepNumber n={2} />
            <h2>Buat Project Baru</h2>
            <ol className="tutOl">
              <li>Buka <strong>STM32CubeIDE</strong></li>
              <li>Klik <strong>File → New → STM32 Project</strong></li>
              <li>Di tab <strong>MCU/MPU Selector</strong>, cari <code>STM32F401CCUx</code></li>
              <li>Klik MCU tersebut, lalu klik <strong>Next</strong></li>
              <li>Beri nama project (contoh: <code>LED_Blink</code>), klik <strong>Finish</strong></li>
              <li>STM32CubeMX akan terbuka otomatis di tab <strong>Pinout &amp; Configuration</strong></li>
            </ol>
          </section>

          {/* ── Step 3 ── */}
          <section className="tutStep" id="rcc">
            <StepNumber n={3} />
            <h2>Konfigurasi RCC (Clock Source)</h2>
            <p>
              RCC menentukan sumber clock MCU. Black Pill memiliki kristal 25MHz external,
              jadi kita aktifkan HSE.
            </p>
            <ol className="tutOl">
              <li>Di panel kiri, buka <strong>System Core → RCC</strong></li>
              <li>Set <strong>High Speed Clock (HSE)</strong> → <code>Crystal/Ceramic Resonator</code></li>
              <li>Biarkan <strong>Low Speed Clock (LSE)</strong> → <code>Disable</code></li>
            </ol>
            <InfoBox>
              <strong>Apa itu HSE?</strong> HSE (High Speed External) adalah kristal external 25MHz yang ada di board Black Pill. Menggunakan HSE memberikan clock yang lebih stabil dan akurat dibanding HSI (internal 16MHz).
            </InfoBox>
          </section>

          {/* ── Step 4 ── */}
          <section className="tutStep" id="sys">
            <StepNumber n={4} />
            <h2>Konfigurasi SYS (Debug)</h2>
            <p>Setting ini penting agar ST-Link bisa memprogram dan debug MCU.</p>
            <ol className="tutOl">
              <li>Di panel kiri, buka <strong>System Core → SYS</strong></li>
              <li>Set <strong>Debug</strong> → <code>Serial Wire</code></li>
              <li>Biarkan <strong>Timebase Source</strong> → <code>SysTick</code></li>
            </ol>
            <WarnBox>
              <strong>Penting!</strong> Jangan biarkan Debug = <code>Disable</code>.
              Jika di-disable, Anda tidak bisa memprogram ulang MCU melalui ST-Link dan harus menggunakan BOOT0 pin untuk recovery.
            </WarnBox>
          </section>

          {/* ── Step 5 ── */}
          <section className="tutStep" id="gpio">
            <StepNumber n={5} />
            <h2>Konfigurasi GPIO Output</h2>
            <p>Sekarang kita set pin-pin LED sebagai output:</p>
            <ol className="tutOl">
              <li>Pada <strong>Pinout View</strong> (gambar chip di kanan), klik pin <code>PA1</code></li>
              <li>Pilih <code>GPIO_Output</code> dari menu dropdown</li>
              <li>Ulangi untuk pin <code>PA2</code>, <code>PA4</code>, <code>PA5</code>, dan <code>PA7</code></li>
            </ol>

            <PinTable />

            <InfoBox>
              <strong>Mengapa PC13 tidak di-set di CubeMX?</strong> Karena kita akan mengkonfigurasi PC13 langsung di user code. Ini menunjukkan bahwa GPIO bisa diinisialisasi secara manual tanpa CubeMX.
            </InfoBox>

            <h3>Verifikasi GPIO Settings</h3>
            <p>Klik <strong>GPIO</strong> di panel kiri, pastikan semua pin sudah dikonfigurasi:</p>
            <div className="tutTableWrap">
              <table className="tutTable">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Nilai</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>GPIO output level</td><td><code>Low</code></td></tr>
                  <tr><td>GPIO mode</td><td><code>Output Push Pull</code></td></tr>
                  <tr><td>GPIO Pull-up/Pull-down</td><td><code>No pull-up and no pull-down</code></td></tr>
                  <tr><td>Maximum output speed</td><td><code>Low</code></td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Step 6 ── */}
          <section className="tutStep" id="clock-tree">
            <StepNumber n={6} />
            <h2>Atur Clock Configuration</h2>
            <p>
              Pindah ke tab <strong>Clock Configuration</strong> di bagian atas.
            </p>
            <ol className="tutOl">
              <li>Pada <strong>Input frequency</strong> (kiri bawah), pastikan tertulis <code>25</code> MHz (HSE)</li>
              <li>Pada <strong>System Clock Mux</strong>, pilih <code>HSE</code> sebagai sumber SYSCLK</li>
              <li>Pastikan <strong>HCLK</strong> menunjukkan <code>25 MHz</code></li>
            </ol>
            <InfoBox>
              <strong>Konfigurasi sederhana:</strong> Untuk tutorial ini kita gunakan HSE 25MHz langsung tanpa PLL.
              Ini sudah cukup untuk LED blink. Untuk aplikasi yang butuh clock lebih tinggi (sampai 84MHz), Anda bisa mengaktifkan PLL.
            </InfoBox>
          </section>

          {/* ── Step 7 ── */}
          <section className="tutStep" id="generate">
            <StepNumber n={7} />
            <h2>Generate Code</h2>
            <ol className="tutOl">
              <li>Klik tombol <strong>GENERATE CODE</strong> (tombol biru, pojok kanan atas)</li>
              <li>Jika muncul dialog, klik <strong>Yes</strong> untuk membuka project</li>
              <li>CubeMX akan men-generate semua file inisialisasi:
                <ul>
                  <li><code>Core/Src/main.c</code> — file utama program</li>
                  <li><code>Core/Inc/main.h</code> — header file</li>
                  <li><code>Core/Src/stm32f4xx_it.c</code> — interrupt handlers</li>
                  <li><code>Core/Src/stm32f4xx_hal_msp.c</code> — HAL MSP init</li>
                </ul>
              </li>
            </ol>
            <WarnBox>
              <strong>Aturan penting:</strong> Hanya tulis kode di antara komentar <code>USER CODE BEGIN</code> dan <code>USER CODE END</code>.
              Kode di luar blok tersebut akan <strong>dihapus</strong> saat Anda re-generate dari CubeMX.
            </WarnBox>
          </section>

          {/* ── Step 8 ── */}
          <section className="tutStep" id="kode">
            <StepNumber n={8} />
            <h2>Tulis Kode LED Blink</h2>
            <p>
              Buka file <code>Core/Src/main.c</code>. Kita perlu menambahkan kode di <strong>tiga tempat</strong>:
            </p>

            <h3>8a. Inisialisasi PC13 (LED bawaan)</h3>
            <p>
              Di dalam fungsi <code>MX_GPIO_Init()</code>, cari blok <code>USER CODE BEGIN MX_GPIO_Init_2</code> dan tambahkan:
            </p>
            <CodeBlock code={gpioInitCode} filename="main.c — MX_GPIO_Init()" />
            <InfoBox>
              <strong>Penjelasan:</strong>
              <br />• <code>__HAL_RCC_GPIOC_CLK_ENABLE()</code> — aktifkan clock untuk Port C
              <br />• <code>GPIO_PIN_SET</code> — PC13 active-low, jadi SET = LED mati saat awal
              <br />• Kita reuse variabel <code>GPIO_InitStruct</code> yang sudah dideklarasikan di atas
            </InfoBox>

            <h3>8b. Kode Blink di While Loop</h3>
            <p>
              Di dalam <code>while(1)</code>, cari blok <code>USER CODE BEGIN 3</code> dan tambahkan:
            </p>
            <CodeBlock code={`/* USER CODE BEGIN 3 */
HAL_GPIO_TogglePin(GPIOA,
    GPIO_PIN_1 | GPIO_PIN_2 | GPIO_PIN_4
    | GPIO_PIN_5 | GPIO_PIN_7);
HAL_GPIO_TogglePin(GPIOC, GPIO_PIN_13);
HAL_Delay(500);
/* USER CODE END 3 */`} filename="main.c — while(1) loop" />

            <h3>Penjelasan Fungsi</h3>
            <div className="tutTableWrap">
              <table className="tutTable">
                <thead>
                  <tr>
                    <th>Fungsi HAL</th>
                    <th>Penjelasan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>HAL_GPIO_TogglePin(port, pin)</code></td>
                    <td>Membalikkan state pin: jika HIGH jadi LOW, jika LOW jadi HIGH</td>
                  </tr>
                  <tr>
                    <td><code>HAL_GPIO_WritePin(port, pin, state)</code></td>
                    <td>Menulis state spesifik ke pin (GPIO_PIN_SET atau GPIO_PIN_RESET)</td>
                  </tr>
                  <tr>
                    <td><code>HAL_Delay(ms)</code></td>
                    <td>Menunggu selama ms milidetik. 500 = setengah detik</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <InfoBox>
              <strong>Mengapa pakai Toggle?</strong> Dengan <code>TogglePin</code>, satu baris saja cukup untuk membuat LED berkedip. Setiap loop, state pin dibalik secara otomatis.
              Alternatifnya, Anda bisa pakai <code>WritePin</code> terpisah untuk ON dan OFF:
            </InfoBox>
            <CodeBlock code={`// Alternatif tanpa Toggle:
HAL_GPIO_WritePin(GPIOA,
    GPIO_PIN_1 | GPIO_PIN_2 | GPIO_PIN_4
    | GPIO_PIN_5 | GPIO_PIN_7, GPIO_PIN_SET);
HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_RESET);
HAL_Delay(500);

HAL_GPIO_WritePin(GPIOA,
    GPIO_PIN_1 | GPIO_PIN_2 | GPIO_PIN_4
    | GPIO_PIN_5 | GPIO_PIN_7, GPIO_PIN_RESET);
HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_SET);
HAL_Delay(500);`} filename="main.c — alternatif WritePin" />

            <h3>8c. Kode Lengkap main.c (Referensi)</h3>
            <p>Berikut tampilan keseluruhan bagian yang penting dari <code>main.c</code>:</p>
            <CodeBlock code={fullMainCode} filename="main.c — kode lengkap (bagian utama)" />
          </section>

          {/* ── Step 9 ── */}
          <section className="tutStep" id="build">
            <StepNumber n={9} />
            <h2>Build dan Flash</h2>
            <ol className="tutOl">
              <li>Sambungkan <strong>ST-Link V2</strong> ke Black Pill:
                <div className="tutTableWrap" style={{ marginTop: "0.5rem" }}>
                  <table className="tutTable">
                    <thead><tr><th>ST-Link</th><th>Black Pill</th></tr></thead>
                    <tbody>
                      <tr><td>SWDIO</td><td>PA13 (SWDIO)</td></tr>
                      <tr><td>SWCLK</td><td>PA14 (SWCLK)</td></tr>
                      <tr><td>GND</td><td>GND</td></tr>
                      <tr><td>3.3V</td><td>3.3V</td></tr>
                    </tbody>
                  </table>
                </div>
              </li>
              <li><strong>Build project:</strong> tekan <code>Ctrl + B</code> atau klik ikon palu (Build)</li>
              <li>Pastikan <strong>0 errors</strong> di console bawah</li>
              <li><strong>Flash ke MCU:</strong> klik <strong>Run → Run As → STM32 C/C++ Application</strong></li>
              <li>Tunggu proses download selesai, MCU akan reset otomatis</li>
            </ol>
          </section>

          {/* ── Step 10 ── */}
          <section className="tutStep" id="hasil">
            <StepNumber n={10} />
            <h2>Hasil Akhir</h2>
            <p>
              Setelah flash berhasil, Anda akan melihat:
            </p>
            <div className="tutResultGrid">
              <div className="tutResultCard">
                <div className="tutResultIcon tutResultOn" />
                <div>
                  <strong>LED PA1, PA2, PA4, PA5, PA7</strong>
                  <p>Berkedip bersamaan setiap 500ms (nyala 500ms, mati 500ms)</p>
                </div>
              </div>
              <div className="tutResultCard">
                <div className="tutResultIcon tutResultBlue" />
                <div>
                  <strong>LED Biru PC13 (built-in)</strong>
                  <p>Berkedip bersamaan, terbalik dari LED lain (active-low)</p>
                </div>
              </div>
            </div>

            <h3>Troubleshooting</h3>
            <div className="tutTableWrap">
              <table className="tutTable">
                <thead>
                  <tr>
                    <th>Masalah</th>
                    <th>Solusi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>LED tidak menyala sama sekali</td>
                    <td>Cek koneksi ST-Link. Pastikan Build sukses (0 errors). Coba tekan tombol Reset di board</td>
                  </tr>
                  <tr>
                    <td>Hanya LED biru yang berkedip</td>
                    <td>LED eksternal belum terhubung dengan benar. Cek polaritas LED (kaki panjang = anoda ke pin, kaki pendek = katoda ke GND)</td>
                  </tr>
                  <tr>
                    <td>Tidak bisa flash / ST-Link error</td>
                    <td>Pastikan SYS Debug = Serial Wire di CubeMX. Jika sudah terlanjur Disable, tahan tombol BOOT0 saat power-on lalu flash</td>
                  </tr>
                  <tr>
                    <td>LED nyala tapi tidak berkedip</td>
                    <td>Kode mungkin stuck di Error_Handler. Cek apakah HSE crystal berfungsi. Coba ganti ke HSI di CubeMX</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="tutStep">
            <div className="tutNextBox">
              <h3>Langkah Selanjutnya</h3>
              <p>Setelah berhasil membuat LED berkedip, Anda bisa mencoba:</p>
              <ul>
                <li><strong>Ubah kecepatan:</strong> Ganti nilai <code>HAL_Delay(500)</code> menjadi angka lain</li>
                <li><strong>Pola berbeda:</strong> Buat LED menyala bergantian (running/wave effect)</li>
                <li><strong>Non-blocking:</strong> Gunakan <code>HAL_GetTick()</code> agar CPU tidak tertahan</li>
                <li><strong>PWM:</strong> Gunakan Timer untuk mengontrol kecerahan LED secara analog</li>
              </ul>
            </div>
          </section>

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
