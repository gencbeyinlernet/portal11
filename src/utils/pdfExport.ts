import jsPDF from "jspdf";
import { StudentRecord } from "../types";

export function exportStudentRecordToPDF(student: StudentRecord) {
  const doc = new jsPDF();
  
  // Header
  doc.setFillColor(30, 41, 59); // Slate-800
  doc.rect(0, 0, 210, 28, "F");
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text("T.C. MILLI EGITIM BAKANLIGI", 105, 12, { align: "center" });
  doc.setFontSize(12);
  doc.text("OGRENCI DETAYLI TAKIP VE GELISIM RAPORU", 105, 22, { align: "center" });
  
  // Student Info Card
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(12);
  doc.text("OGRENCI BILGILERI", 14, 38);
  doc.setLineWidth(0.5);
  doc.setDrawColor(203, 213, 225);
  doc.line(14, 40, 196, 40);
  
  doc.setFontSize(10);
  doc.text(`Ad Soyad: ${student.name} ${student.surname}`, 14, 48);
  doc.text(`Ogrenci No: ${student.studentNo}`, 14, 55);
  doc.text(`Sinif / Sube: ${student.gradeLevel}. Sinif / ${student.branch}`, 14, 62);
  doc.text(`Veli Iletisim: ${student.parentContact}`, 110, 48);
  doc.text(`Toplam Devamsizlik: ${student.absenceDays} Gun`, 110, 55);
  doc.text(`Rapor Tarihi: ${new Date().toLocaleDateString("tr-TR")}`, 110, 62);
  
  // Devamsızlık Detayları
  doc.setFontSize(12);
  doc.text("DEVAMSIZLIK GECMISI", 14, 76);
  doc.line(14, 78, 196, 78);
  doc.setFontSize(9);
  if (student.absenceDates.length > 0) {
    const datesStr = student.absenceDates.join(", ");
    doc.text(`Kayitli Devamsizlik Tarihleri: ${datesStr}`, 14, 85);
  } else {
    doc.text("Bu ogrencinin sisteme islenmis devamsizligi bulunmamaktadir.", 14, 85);
  }
  
  // Performans & Notlar
  doc.setFontSize(12);
  doc.text("PERFORMANS VE PROJE NOTLARI", 14, 100);
  doc.line(14, 102, 196, 102);
  doc.setFontSize(9);
  
  let yOffset = 110;
  if (student.performanceScores.length > 0) {
    student.performanceScores.forEach((p, idx) => {
      doc.text(`${idx + 1}. [${p.term}] - ${p.topic}: ${p.score} Puan (Tarih: ${p.date})`, 14, yOffset);
      yOffset += 7;
    });
  } else {
    doc.text("Henuz kaydedilmis performans puani bulunmamaktadir.", 14, yOffset);
    yOffset += 7;
  }
  
  // Davranış ve Gözlem Notları
  yOffset += 8;
  doc.setFontSize(12);
  doc.text("OGRETMEN GOZLEM VE REHBERLIK NOTLARI", 14, yOffset);
  doc.line(14, yOffset + 2, 196, yOffset + 2);
  yOffset += 10;
  
  doc.setFontSize(9);
  if (student.behaviorNotes.length > 0) {
    student.behaviorNotes.forEach((b, idx) => {
      const typeLabel = b.type === "positive" ? "[Olumlu/Takdir]" : b.type === "improvement" ? "[Gelistirilmeli]" : "[Genel]";
      doc.text(`${idx + 1}. ${b.date} - ${typeLabel} ${b.note}`, 14, yOffset);
      yOffset += 7;
    });
  } else {
    doc.text("Kayitli rehberlik notu bulunmamaktadir.", 14, yOffset);
  }
  
  // Footer & Approval
  doc.setFontSize(10);
  doc.text("Danisman Ogretmen: Burak Turgut", 14, 260);
  doc.text("Okul Mudurlugu Onayi: .........................", 110, 260);
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("Bu belge Egitim ve Proje Yonetim Sistemi tarafindan otomatik uretilmistir.", 105, 285, { align: "center" });
  
  // Save file
  doc.save(`${student.studentNo}_${student.name}_${student.surname}_Gelisim_Raporu.pdf`);
}
