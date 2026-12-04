"use client";

import { Box, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react";

const typoHeadStyle = {
  fontWeight: "bold",
  overflow: "auto",
  whiteSpace: "nowrap",
  borderRight: "1px solid #E9DEDB",
  backgroundColor: "#352B2E",
  color: "#FFFFFF",
};

const typoBodyStyle = {
  overflow: "auto",
  whiteSpace: "nowrap",
  borderRight: "1px solid #E9DEDB",
  fontVariantNumeric: "tabular-nums",
};

export default function Customer({
  weddingData,
}: {
  weddingData: {
    wedding: {
      _id: string;
      groomName: string;
      brideName: string;
    };
    congratulatoryMoney: {
      participant: {
        _id?: string;
        name?: string;
        phone?: string;
        money?: number;
        ticket?: number;
      }[];
      total: number;
    };
  };
}) {
  const [weddingPeople, setWeddingPeople] = useState<{ groom: string; bride: string }>({ groom: "", bride: "" });
  const [participant, setParticipant] = useState<
    {
      _id?: string;
      name?: string;
      phone?: string;
      money?: number;
      ticket?: number;
    }[]
  >([]);
  const [total, setTotal] = useState<number>(0);
  const [totalTicket, setTotalTicket] = useState<number>(0);

  useEffect(() => {
    if (weddingData != undefined) {
      setWeddingPeople({ groom: weddingData.wedding.groomName, bride: weddingData.wedding.brideName });
      setParticipant(weddingData.congratulatoryMoney.participant);
      setTotal(weddingData.congratulatoryMoney.total);
      const ticketTotal = weddingData.congratulatoryMoney.participant
        .map((it) => it.ticket)
        .reduce((prev, curr) => (prev != undefined ? prev : 0) + (curr != undefined ? curr : 0), 0);
      setTotalTicket(ticketTotal || 0);
    }
  }, [weddingData]);
  return (
    <>
      <Grid
        sx={{
          bgcolor: "background.default",
          backgroundImage: 'url("/photo/45-degree-fabric-light.png")',
          minHeight: "100vh",
        }}
      >
        <audio autoPlay loop>
          <source src={"/assets/song.mp3"} />
        </audio>
        <Box sx={{ width: "70%", overflow: "hidden", margin: "0 auto" }}>
          <Box
            sx={{
              width: "100%",
              textAlign: "center",
              paddingTop: "42",
              fontWeight: "500 !important",
            }}
          >
            <Grid
              sx={{
                marginTop: 10,
                fontSize: "1.75rem",
                fontFamily: '"Gowun Batang", serif',
                fontWeight: 700,
                wordBreak: "keep-all",
                marginBottom: 5,
              }}
            >
              {`${weddingPeople.groom} ・ ${weddingPeople.bride}의 결혼식 축의금`}
            </Grid>
          </Box>
        </Box>
        <Box>
          <TableContainer
            component={Paper}
            sx={{
              width: "80%",
              margin: "auto",
              border: "1px solid #E9DEDB",
              boxShadow: "none",
            }}
          >
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="center" sx={typoHeadStyle}>
                    이름
                  </TableCell>
                  <TableCell align="center" sx={typoHeadStyle}>
                    연락처
                  </TableCell>
                  <TableCell align="center" sx={typoHeadStyle}>
                    식권 수량
                  </TableCell>
                  <TableCell align="center" sx={typoHeadStyle}>
                    축의금
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {participant.map((it, i) => (
                  <TableRow key={i}>
                    <TableCell align="center" sx={typoBodyStyle}>
                      {it.name}
                    </TableCell>
                    <TableCell align="center" sx={typoBodyStyle}>
                      {it.phone}
                    </TableCell>
                    <TableCell align="center" sx={typoBodyStyle}>
                      {it.ticket}
                    </TableCell>
                    <TableCell align="center" sx={typoBodyStyle}>
                      {it.money}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell align="center" sx={typoBodyStyle} colSpan={2}>
                    총
                  </TableCell>
                  <TableCell align="center" sx={typoBodyStyle}>
                    {totalTicket}
                  </TableCell>
                  <TableCell align="center" sx={typoBodyStyle}>
                    {total}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Grid>
    </>
  );
}
