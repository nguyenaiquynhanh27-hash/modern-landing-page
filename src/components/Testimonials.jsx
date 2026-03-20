"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "NextGen giúp tôi xây dựng website chỉ trong 30 phút. Doanh số tăng gấp 3 lần!",
    name: "Nguyễn Thị Lan",
    role: "CEO, Shop Thời Trang",
  },
  {
    quote: "Giao diện đẹp, tốc độ cực nhanh, hỗ trợ 24/7. Rất hài lòng!",
    name: "Trần Văn Minh",
    role: "Founder, Startup Tech",
  },
  {
    quote: "Công cụ tuyệt vời cho người không biết code. Khuyến khích mọi người dùng thử.",
    name: "Lê Thị Hương",
    role: "Freelancer Designer",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            Khách hàng nói gì về chúng tôi
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} className="text-yellow-400" size={20} />
                ))}
              </div>

              <p className="text-lg italic text-gray-600 dark:text-gray-400 mb-6">
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-3xl">
                  👤
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}