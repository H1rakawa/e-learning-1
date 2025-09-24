import Header from "@/com/shared/Header";
import Footer from "@/com/shared/Footer";
import Button from "@/com/shared/Button";

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: "Phát triển phần mềm",
      description:
        "Chúng tôi cung cấp các giải pháp phần mềm tùy chỉnh theo yêu cầu cụ thể của doanh nghiệp, từ ứng dụng web đến ứng dụng di động.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      features: [
        "Ứng dụng web responsive",
        "Ứng dụng di động",
        "Hệ thống quản lý",
        "API tích hợp",
      ],
    },
    {
      id: 2,
      title: "Tư vấn công nghệ",
      description:
        "Đội ngũ chuyên gia giàu kinh nghiệm sẽ tư vấn và đưa ra các giải pháp công nghệ tối ưu cho doanh nghiệp của bạn.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      features: [
        "Đánh giá hiện trạng",
        "Lập kế hoạch chuyển đổi số",
        "Tư vấn kiến trúc hệ thống",
        "Đào tạo nhân viên",
      ],
    },
    {
      id: 3,
      title: "Bảo mật thông tin",
      description:
        "Bảo vệ dữ liệu và hệ thống của doanh nghiệp với các giải pháp bảo mật đa lớp, tiên tiến nhất.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      features: [
        "Kiểm tra bảo mật",
        "Mã hóa dữ liệu",
        "Quản lý quyền truy cập",
        "Giám sát an ninh 24/7",
      ],
    },
    {
      id: 4,
      title: "Cloud Computing",
      description:
        "Giải pháp điện toán đám mây giúp doanh nghiệp tối ưu hóa chi phí và nâng cao hiệu suất hoạt động.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
          />
        </svg>
      ),
      features: [
        "Migration lên cloud",
        "Quản lý tài nguyên",
        "Backup và recovery",
        "Auto-scaling",
      ],
    },
    {
      id: 5,
      title: "Dịch vụ hỗ trợ",
      description:
        "Hỗ trợ kỹ thuật 24/7, đảm bảo hệ thống của bạn luôn hoạt động ổn định và hiệu quả.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"
          />
        </svg>
      ),
      features: [
        "Hỗ trợ kỹ thuật",
        "Bảo trì hệ thống",
        "Cập nhật và nâng cấp",
        "Đào tạo sử dụng",
      ],
    },
    {
      id: 6,
      title: "Tích hợp hệ thống",
      description:
        "Kết nối và tích hợp các hệ thống hiện có để tạo ra một giải pháp tổng thể, hiệu quả.",
      icon: (
        <svg
          className="w-12 h-12 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      ),
      features: [
        "API tích hợp",
        "Kết nối database",
        "Đồng bộ dữ liệu",
        "Workflow automation",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          <div className="container mx-auto relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Dịch vụ của chúng tôi
              </h1>
              <p className="text-xl text-foreground/70 mb-8 leading-relaxed">
                ABC Holding cung cấp đầy đủ các giải pháp công nghệ toàn diện,
                giúp doanh nghiệp của bạn phát triển bền vững trong kỷ nguyên
                số.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-background p-8 rounded-2xl shadow-lg border border-border/40 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center text-foreground/70"
                      >
                        <svg
                          className="w-4 h-4 text-primary mr-2 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" className="w-full">
                    Tìm hiểu thêm
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Quy trình làm việc
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Chúng tôi tuân thủ quy trình làm việc chuyên nghiệp để đảm bảo
                chất lượng và tiến độ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Step 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Phân tích yêu cầu
                </h3>
                <p className="text-foreground/70">
                  Tìm hiểu và phân tích chi tiết nhu cầu của khách hàng
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Thiết kế giải pháp
                </h3>
                <p className="text-foreground/70">
                  Đề xuất và thiết kế giải pháp tối ưu nhất
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                  3
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Phát triển
                </h3>
                <p className="text-foreground/70">
                  Triển khai và phát triển theo kế hoạch đã định
                </p>
              </div>

              {/* Step 4 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                  4
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Bàn giao & hỗ trợ
                </h3>
                <p className="text-foreground/70">
                  Bàn giao sản phẩm và hỗ trợ sau triển khai
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sẵn sàng bắt đầu dự án của bạn?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Hãy để chúng tôi giúp bạn biến ý tưởng thành hiện thực với những
                giải pháp công nghệ tiên tiến nhất.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg px-8">
                  Liên hệ tư vấn
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  Xem portfolio
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
