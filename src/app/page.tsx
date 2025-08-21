"use client";
import useSchool from "@lp-persada/hooks/school/useSchool";
import { useEffect } from "react";

export default function Home() {
  const { getSchoolData, schoolData } = useSchool();

  useEffect(() => {
    getSchoolData();
  }, []);
  return (
    <div className="w-full flex flex-col justify-center p-5">
      Dashboard
      <div className="flex flex-col w-full">
        <p>Daftar Sekolah</p>

        <div className="grid grid-cols-3 gap-2">
          {schoolData.data &&
            schoolData.data.map((school, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-[5px] border border-[#b1b2b3] gap-3 p-3"
              >
                <p>{school.sekolah}</p>
                <p>Alamat: {school.alamat_jalan}</p>
                <p>Alamat: {school.alamat_jalan}</p>
                <p>jenjang: {school.bentuk}</p>
                <p>kecamatan: {school.kecamatan}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
