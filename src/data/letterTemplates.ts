import { TemplateOption } from '../types';
import kasuhBouquetImg from '../assets/images/kasuh_bouquet_1786895330486.jpg';
import gugusGroupLawnImg from '../assets/images/gugus_group_lawn_1786895348207.jpg';
import gugusSelfieCourtImg from '../assets/images/gugus_selfie_court_1786895373280.jpg';
import gugusStudioPoseImg from '../assets/images/gugus_studio_pose_1786895393723.jpg';

export const GUGUS_PHOTOS = {
  kasuhBouquet: kasuhBouquetImg,
  gugusGroupLawn: gugusGroupLawnImg,
  gugusSelfieCourt: gugusSelfieCourtImg,
  gugusStudioPose: gugusStudioPoseImg,
};

export const LETTER_TEMPLATES: TemplateOption[] = [
  {
    id: 'akrab',
    title: 'Penting Banget',
    subtitle: 'Surat apresiasi penuh terima kasih untuk Kakak Asuh tercinta',
    tag: 'Wajib Baca ♡',
    data: {
      kakakName: 'Kak Nay & Kak Nana',
      gugusName: 'Gugus 43 Kajang Padati',
      senderName: 'Desbi Bagus Pramudya (Informatika’26)',
      tagline1: 'Our Memorise',
      tagline2: 'Kajang Padati',
      tagline3: 'Letter',
      quote: 'We step into university life, not as perfect souls, but as hopeful ones.',
      letterGreeting: 'Dear Kak Nay & Kak Nana...',
      letterParagraphs: [
        'Haloo Kak Nay dan Kak Nana, Salam Kenal yahh, aku Desbi Bagus Pramudya biasa di panggil Pramudya dari Program Studi Informatika’26 dan berasal dari Kebumen.',
        'Kak, pertama-tama akuu dan kami Gugus 43 mau ngucapin big thanks banyaaak udah kuat dan super sabar nemenin kerandoman Gugus 43 dari Day One sampai One Day! Makasih udah punya stok sabar dan kepedulian yang seluas samudera buat kita yang kelakuannya ajaib-ajaib ini hehee..',
        'Besar harapanku, ikatan kekeluargaan Gugus 43 ini gak berhenti pas PKKBN usai aja, tapi bisa terus berlanjut sampai kapan pun! Semoga perjalanan kuliah Kakak ke depannya makin mulus, semua impian dan cita-citanya bisa terwujud satu per satu, semester ini makin josjis, dikelilingi orang-orang asik, plus makin meroket suksesny baik di lingkungan organisasi maupun akademis! We love you to the moon and back, Kak Nay & Kak Nana, Thanks For All yaww'
      ],
      closingText: "Pramudya '26",
      photos: [
        kasuhBouquetImg,
        gugusGroupLawnImg,
        gugusSelfieCourtImg,
        gugusStudioPoseImg
      ],
      stampDate: '2024/2025',
      themeColor: 'burgundy'
    }
  }
];
