import Image from "next/image"
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


const boardMembers = [
  { name: "NGUYEN VIET HUNG", role: "Founder & CEO", image: "/images/company/CEO.jpg" },
  { name: "LE THANH NGHI", role: "Vice President of Vaix Japan", image: '/images/company/LeThanhNghi.svg' },
  { name: "DAO MINH TU", role: "Chief Technology Officer", image: "/images/company/DaoMinTu.png" },
  { name: "NGUYEN VAN KHUONG", role: "Chief Operating Officer", image: "/images/company/NguyenVanKhuong.png" },
  { name: "TRAN XUAN HIEN", role: "CAD/CAM Team Lead", image: "/images/company/TranXuanHien.png" },
  { name: "NGUYEN DINH NHU", role: "AI Team Lead", image: "/images/company/NguyenDinhNhu.png" },
  { name: "NGUYEN HOANG DUC", role: "VR/XR Team Lead", image: "/images/company/NguyenHoangDuc.png" },
  { name: "NAGOMI MAI", role: "Business Manager", image: "/images/company/NAGOMI MAI.png" },
  { name: "MAO MINH THU", role: "HR Manager", image: "/images/company/HRmanager.png" },
]

export function ManagementBoardSection() {
  return (
    <section id="management-board" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">Management Board</h2>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-10" staggerChildren={0.1}>
        {boardMembers.map((member, index) => (
          <FadeIn key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="aspect-[4/5] relative">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top p-6"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            <div className="p-6 text-center bg-gray-100">
              <h3 className="text-green-500 font-bold uppercase mb-1">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          </FadeIn>
        ))}
      </StaggerContainer>
    </section>
  )
}
