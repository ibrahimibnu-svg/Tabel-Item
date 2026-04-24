function TabelItem({ nama, nilai_pekanan, nilai_bulanan, nilai_akhir, kehadiran }) {
    const statusKelulusan = nilai_akhir >= 75 && kehadiran >= 80 ? "Lulus" : "Tidak Lulus";
    
    return (
        <tr>
            <td>{nama}</td>
            <td>{nilai_pekanan}</td>
            <td>{nilai_bulanan}</td>
            <td>{nilai_akhir}</td>
            <td>{kehadiran}</td>
            <td>{statusKelulusan}</td>
        </tr>
    )
}

export default TabelItem;