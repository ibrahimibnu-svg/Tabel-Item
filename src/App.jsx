import { useState } from "react";
import "./App.css";
import TabelItem from "./TableItem";

function App() {
  const [count, setCount] = useState(0);

  const dataSiswa = [
    {
      nama: "Ahmad",
      nilai_pekanan: 80,
      nilai_bulanan: 85,
      nilai_akhir: 82,
      kehadiran: 90,
    },
    {
      nama: "Siti",
      nilai_pekanan: 70,
      nilai_bulanan: 65,
      nilai_akhir: 68,
      kehadiran: 85,
    },
    {
      nama: "Umar",
      nilai_pekanan: 90,
      nilai_bulanan: 92,
      nilai_akhir: 91,
      kehadiran: 75,
    },
    {
      nama: "Fatimah",
      nilai_pekanan: 88,
      nilai_bulanan: 85,
      nilai_akhir: 86,
      kehadiran: 100,
    },
  ];

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <td>Nama Siswa</td>
            <td>Nilai Pekanan</td>
            <td>Nilai Bulanan</td>
            <td>Nilai Akhir</td>
            <td>Kehadiran</td>
            <td>Status</td>
          </tr>
        </thead>

        <tbody>
          {dataSiswa.map((siswa, index) => (
            <TabelItem key={index} {...siswa} />
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;