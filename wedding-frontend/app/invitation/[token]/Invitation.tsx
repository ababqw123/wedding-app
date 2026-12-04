"use client";

import { keyframes } from "@emotion/react";
import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material";
import { Dayjs } from "dayjs";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

import KakaoMap from "@/companent/KakaoMap";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import MusicOffIcon from "@mui/icons-material/MusicOff";
import { easeOut, numeral, serif } from "../../theme";

type Wedding = {
  _id: string;
  date: Dayjs;
  time: string;
  company: string;
  hall: string;
  people: {
    groomName: string;
    groomFather: string;
    groomMother: string;
    brideName: string;
    brideFather: string;
    brideMother: string;
  };
};

type Company = {
  _id: string;
  name: string;
  addr: string;
  phone: string;
  hallList: Array<{ order: number; name: string; floor: number; size: string }>;
};

const weddingImages = ["/assets/Gallery_Photo_1.webp", "/assets/Gallery_Photo_2.webp", "/assets/Gallery_Photo_3.webp"];

const rise = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

// The hero is the one orchestrated entrance; everything below stays still.
const enter = (delayMs: number) => ({ animation: `${rise} 900ms ${easeOut} ${delayMs}ms both` });

// Fixed to Korea time so server and client render the same day.
function formatDate(date: Dayjs | string) {
  const d = new Date(String(date));
  if (Number.isNaN(d.getTime())) return { numeric: "", weekday: "" };
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", weekday: "long" })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  );
  return { numeric: `${parts.year}. ${parts.month}. ${parts.day}`, weekday: parts.weekday };
}

// `time` is stored as an hour ("11", "14").
function formatHour(time: string) {
  const h = Number(time);
  if (!time || Number.isNaN(h)) return "";
  return `${h < 12 ? "오전" : "오후"} ${h % 12 || 12}시`;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Typography component="h2" sx={{ fontFamily: serif, fontSize: "1.25rem", fontWeight: 700, color: "primary.main", textAlign: "center", mb: 4 }}>
      {children}
    </Typography>
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const section = { px: 3, py: 8, borderTop: "1px solid", borderColor: "divider" };

export default function Invitation({ wedding, company }: { wedding?: Wedding; company?: Company }) {
  const router = useRouter();
  const params = useParams<{ token: string }>();
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);
  const [account, setAccount] = useState<"groom" | "bride" | null>(null);

  useEffect(() => {
    if (reduceMotion) videoRef.current?.pause();
  }, [reduceMotion]);

  if (!wedding?.people) {
    return (
      <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 3, textAlign: "center" }}>
        <Typography sx={{ fontFamily: serif }}>청첩장 정보를 불러오지 못했습니다. 주소를 다시 확인해 주세요.</Typography>
      </Box>
    );
  }

  const p = wedding.people;
  const { numeric, weekday } = formatDate(wedding.date);
  const venue = [company?.name, wedding.hall].filter(Boolean).join(" ");

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  };

  return (
    <Box sx={{ bgcolor: "background.default", backgroundImage: 'url("/photo/45-degree-fabric-light.png")', minHeight: "100vh" }}>
      <Box
        component="main"
        sx={{
          maxWidth: 480,
          mx: "auto",
          bgcolor: "background.paper",
          color: "text.primary",
          fontFamily: serif,
          overflowX: "hidden",
          boxShadow: { sm: "0 0 0 1px #E9DEDB, 0 24px 48px -24px rgba(53,43,46,0.25)" },
        }}
      >
        <audio ref={audioRef} autoPlay loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src="/assets/song.mp3" />
        </audio>
        <IconButton
          onClick={toggleMusic}
          aria-label={playing ? "배경음악 끄기" : "배경음악 켜기"}
          sx={{
            position: "fixed",
            top: "calc(12px + env(safe-area-inset-top))",
            right: 12,
            zIndex: 10,
            width: 44,
            height: 44,
            bgcolor: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(6px)",
            color: "primary.main",
            boxShadow: "0 0 0 1px #E9DEDB",
            "&:hover": { bgcolor: "#FFFFFF" },
          }}
        >
          {playing ? <MusicNoteIcon /> : <MusicOffIcon />}
        </IconButton>

        {/* Hero */}
        <Box component="header" sx={{ px: 3, pt: 9, pb: 8, textAlign: "center" }}>
          <Box
            sx={{
              ...enter(0),
              width: "78%",
              mx: "auto",
              aspectRatio: "3 / 4",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
              bgcolor: "divider",
              outline: "1px solid",
              outlineColor: "divider",
              outlineOffset: 8,
            }}
          >
            <video ref={videoRef} aria-hidden="true" autoPlay loop muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}>
              <source src="/assets/BackgroundVideo.mp4" type="video/mp4" />
            </video>
          </Box>

          <Typography
            component="h1"
            sx={{ ...enter(250), mt: 6, fontFamily: serif, fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.4, textWrap: "balance" }}
          >
            {p.groomName}
            <Box component="span" sx={{ fontFamily: numeral, fontWeight: 400, color: "primary.main", mx: 1.5 }}>
              &amp;
            </Box>
            {p.brideName}
          </Typography>

          <Box sx={enter(450)}>
            <Typography sx={{ mt: 3, fontFamily: numeral, fontSize: "2.5rem", lineHeight: 1, fontVariantNumeric: "lining-nums tabular-nums" }}>
              {numeric}
            </Typography>
            <Typography sx={{ mt: 1.5, fontFamily: serif, color: "text.secondary" }}>
              {[weekday, formatHour(wedding.time)].filter(Boolean).join(" ")}
            </Typography>
            <Typography sx={{ mt: 0.5, fontFamily: serif, color: "text.secondary" }}>{venue}</Typography>
          </Box>
        </Box>

        {/* Invitation */}
        <Box component="section" sx={{ ...section, textAlign: "center" }}>
          <SectionTitle>초대합니다</SectionTitle>
          <Typography sx={{ fontFamily: serif, lineHeight: 2.1, whiteSpace: "pre-line", wordBreak: "keep-all" }}>
            {`서로를 마주보며 키워온 사랑으로
이제 함께의 큰 사랑으로 나아가기를 다짐합니다.
'영원한 함께'로 불리울 우리의 사랑을
여러분의 축복과 함께 키워가고자 합니다.
앞날을 축복해 주시면 감사하겠습니다.`}
          </Typography>

          <Box
            component="dl"
            sx={{
              mt: 6,
              mb: 0,
              display: "grid",
              gridTemplateColumns: "auto auto auto",
              justifyContent: "center",
              alignItems: "baseline",
              columnGap: 1.5,
              rowGap: 1.5,
              "& dt": { textAlign: "right" },
              "& dd": { m: 0, textAlign: "left" },
            }}
          >
            <dt>{`${p.groomFather} · ${p.groomMother}`}</dt>
            <Box component="dd" sx={{ color: "text.secondary", fontSize: "0.875rem" }}>의 아들</Box>
            <Box component="dd" sx={{ fontWeight: 700, fontSize: "1.125rem" }}>{p.groomName}</Box>
            <dt>{`${p.brideFather} · ${p.brideMother}`}</dt>
            <Box component="dd" sx={{ color: "text.secondary", fontSize: "0.875rem" }}>의 딸</Box>
            <Box component="dd" sx={{ fontWeight: 700, fontSize: "1.125rem" }}>{p.brideName}</Box>
          </Box>
        </Box>

        {/* Gallery */}
        <Box component="section" sx={{ ...section, px: 0, "& .slick-dots": { position: "static", mt: 2 }, "& .slick-dots li button:before": { color: "primary.main" } }}>
          <SectionTitle>우리의 순간</SectionTitle>
          <Slider dots fade arrows={false} infinite autoplay={!reduceMotion} autoplaySpeed={4000} speed={600} pauseOnHover pauseOnFocus>
            {weddingImages.map((image, i) => (
              <Box key={image} sx={{ px: 3 }}>
                <Box
                  component="img"
                  src={image}
                  alt={`웨딩 사진 ${i + 1}`}
                  width={480}
                  height={600}
                  loading={i === 0 ? "eager" : "lazy"}
                  sx={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 1, display: "block" }}
                />
              </Box>
            ))}
          </Slider>
        </Box>

        {/* Location */}
        <Box component="section" sx={{ ...section, textAlign: "center" }}>
          <SectionTitle>오시는 길</SectionTitle>
          <Box sx={{ height: 280, borderRadius: 1, overflow: "hidden", border: "1px solid", borderColor: "divider" }}>
            <KakaoMap location={company?.addr ?? ""} />
          </Box>
          <Typography sx={{ mt: 3, fontFamily: serif, fontWeight: 700, fontSize: "1.125rem" }}>{venue}</Typography>
          <Typography sx={{ mt: 1, fontFamily: serif, color: "text.secondary", wordBreak: "keep-all" }}>{company?.addr}</Typography>
          {company?.phone && (
            <Typography component="a" href={`tel:${company.phone}`} sx={{ display: "inline-block", mt: 1, color: "primary.main", fontFamily: serif }}>
              {company.phone}
            </Typography>
          )}
        </Box>

        {/* Congratulatory money */}
        <Box component="section" sx={{ ...section, textAlign: "center" }}>
          <SectionTitle>마음 전하실 곳</SectionTitle>
          <Typography sx={{ fontFamily: serif, color: "text.secondary", mb: 4, wordBreak: "keep-all" }}>
            축하의 마음을 담아 축의금을 전달해 보세요.
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
            {(["groom", "bride"] as const).map((side) => (
              <Button
                key={side}
                variant="outlined"
                onClick={() => setAccount(side)}
                sx={{ py: 2, fontFamily: serif, color: "text.primary", borderColor: "divider", "&:hover": { borderColor: "primary.main", bgcolor: "transparent" } }}
              >
                {side === "groom" ? "신랑측 계좌" : "신부측 계좌"}
              </Button>
            ))}
          </Box>
        </Box>

        <Dialog open={account !== null} onClose={() => setAccount(null)} fullWidth maxWidth="xs" PaperProps={{ sx: { borderRadius: 2 } }}>
          <DialogTitle sx={{ fontFamily: serif, textAlign: "center" }}>{account === "bride" ? "신부에게" : "신랑에게"}</DialogTitle>
          <DialogContent sx={{ textAlign: "center", fontFamily: serif }}>
            <Typography sx={{ fontFamily: serif }}>{`예금주 ${account === "bride" ? p.brideName : p.groomName}`}</Typography>
            <Typography sx={{ mt: 1, fontFamily: numeral, fontSize: "1.25rem", fontVariantNumeric: "tabular-nums" }}>000-000000-00000</Typography>
            <Button onClick={() => setAccount(null)} sx={{ mt: 3 }}>
              닫기
            </Button>
          </DialogContent>
        </Dialog>

        <Box sx={{ px: 3, pt: 2, pb: "calc(48px + env(safe-area-inset-bottom))" }}>
          <Button variant="contained" fullWidth size="large" onClick={() => router.replace(`/register/${params.token}`)} sx={{ py: 1.75, fontFamily: serif, fontSize: "1rem" }}>
            사전 등록하기
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
