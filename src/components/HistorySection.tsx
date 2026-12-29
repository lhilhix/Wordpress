import React from "react";
import { motion } from "motion/react";
import { History, Target, TrendingUp, MapPin } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

const HistorySection: React.FC = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: History,
      title: t("Fundação", "Founded"),
      desc: t(
        "Início de atividade em 1964 em Braga, preservando rigor técnico através de três gerações familiares.",
        "Operations began in 1964 in Braga, carrying technical discipline across three family generations."
      ),
      surface: "bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/12 dark:border-[#B9C1C3]/15",
    },
    {
      icon: TrendingUp,
      title: t("Verticalização", "Vertical Integration"),
      desc: t(
        "Integração de injeção de plásticos, galvanoplastia e metalização a vácuo sob um único parceiro industrial.",
        "Integrated plastic injection, galvanoplasty, and vacuum metallization under one manufacturing partner."
      ),
      surface: "bg-white dark:bg-[#17252C] border border-[#17252C]/12 dark:border-[#B9C1C3]/15",
    },
    {
      icon: Target,
      title: t("Qualidade", "Quality"),
      desc: t(
        "Compromisso com controlo dimensional, estabilidade de acabamentos e melhoria contínua em todas as séries.",
        "Dedicated to dimensional control, finish consistency, and continuous improvement across serial production."
      ),
      surface: "bg-white dark:bg-[#17252C] border border-[#17252C]/12 dark:border-[#B9C1C3]/15",
    },
    {
      icon: MapPin,
      title: t("Origem", "Origin"),
      desc: t(
        "Made in Braga, Portugal — no coração de um dos principais polos industriais e tecnológicos da Europa.",
        "Made in Braga, Portugal — situated within one of Europe's leading industrial and engineering hubs."
      ),
      surface: "bg-[#17252C] dark:bg-[#0D161A] border border-[#17252C] dark:border-[#B9C1C3]/15 text-[#F3F2EE]",
      darkCard: true,
    },
  ];

  const stats = [
    { value: "1964", label: t("Ano de Fundação", "Year Founded") },
    { value: "60+", label: t("Anos de História", "Years of Heritage") },
    { value: "3", label: t("Gerações", "Generations") },
    { value: "3", label: t("Tecnologias Centrais", "Core Technologies") },
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#17252C] border-y border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-colors duration-200 overflow-hidden" id="history">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-14 items-start">
          {/* Left Side */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="micro-label text-[#B88A52] mb-4"
            >
              {t("Legado & Continuidade", "Legacy & Continuity")}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="display-medium mb-7 text-[#17252C] dark:text-[#F3F2EE]"
            >
              {t(
                "Mais de seis décadas de precisão industrial.",
                "Over six decades of industrial precision."
              )}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-5 text-base text-[#303E45]/85 dark:text-[#B9C1C3]/85 leading-relaxed"
            >
              <p>
                {t(
                  "Fundada em 1964 na cidade de Braga, Portugal, a Plásticos Bueso atravessa três gerações unidas pela mesma exigência: transformar matéria-prima em componentes rigorosos, estéticos e duradouros.",
                  "Founded in 1964 in Braga, Portugal, Plásticos Bueso spans three generations united by the same standard: transforming raw polymers into precise, refined, and durable components."
                )}
              </p>
              <p>
                {t(
                  "Ao longo de mais de 60 anos, evoluímos de uma oficina industrial para um parceiro integrado capaz de executar injeção de plásticos, galvanoplastia e metalização a vácuo num único fluxo produtivo.",
                  "Over more than 60 years, we evolved from an industrial workshop into an integrated partner performing plastic injection, galvanoplasty, and vacuum metallization in a single manufacturing flow."
                )}
              </p>
              <p>
                {t(
                  "Hoje servimos indústria técnica, fabricantes europeus de mobiliário e sanitários, bem como projetos especializados de restauro de óticas clássicas.",
                  "Today we support technical industry, European furniture and sanitary manufacturers, and specialist classic vehicle optic restoration projects."
                )}
              </p>
            </motion.div>
          </div>

          {/* Right Side Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
            {cards.map((c, idx) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className={`p-7 ${c.surface}`}
                >
                  <div className="flex items-center gap-3 mb-3.5">
                    <Icon className="text-[#B88A52]" size={20} />
                    <h4
                      className={`text-sm font-bold uppercase tracking-[0.06em] ${
                        c.darkCard ? "text-[#F3F2EE]" : "text-[#17252C] dark:text-[#F3F2EE]"
                      }`}
                    >
                      {c.title}
                    </h4>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      c.darkCard ? "text-[#B9C1C3]" : "text-[#303E45]/80 dark:text-[#B9C1C3]/80"
                    }`}
                  >
                    {c.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-16 pt-14 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="font-mono text-4xl sm:text-5xl font-semibold text-[#B88A52] tracking-tight tabular-nums mb-1.5">
                {stat.value}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#303E45]/65 dark:text-[#B9C1C3]/65">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
