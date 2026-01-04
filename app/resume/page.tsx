import { Download, Phone, Mail } from "lucide-react";

export default function Resume() {
  return (
    <main className="w-full bg-gray-100 py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Download Button */}
        <div className="mb-6 flex justify-end">
          <a 
            href="/Coach-Alexander-Aina-CV.pdf" 
            download="Coach-Alexander-Aina-CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </a>
        </div>

        {/* Resume Document */}
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 border border-gray-200">
          
          {/* Header */}
          <header className="border-b-2 border-[var(--color-gold)] pb-6 mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-2">
              Coach Alexander Aina
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              Chess Coach | National Chess Arbiter | Youth & Inclusive Chess Development Specialist
            </p>
          </header>

          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              PROFESSIONAL SUMMARY
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I am a chess coach and certified national chess arbiter with practical experience in youth chess coaching, school chess programs, tournament organization, and inclusive chess education. My work focuses on using chess as a structured educational tool to develop critical thinking, discipline, emotional control, and confidence in children and teenagers.
              </p>
              <p>
                I have worked extensively with primary and secondary school students, organized youth chess championships, and provided structured chess instruction tailored to different learning needs. My combined experience as a coach, tournament organizer, and arbiter enables me to deliver chess education and competitions that meet professional, ethical, and developmental standards.
              </p>
            </div>
          </section>

          {/* Core Skills & Competencies */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              CORE SKILLS & COMPETENCIES
            </h2>
            <div className="grid md:grid-cols-2 gap-3 text-gray-700">
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Youth chess coaching (ages 6–17)</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Inclusive chess education and special-care support</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>School chess program development</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Private and group chess training</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Tournament organization and coordination</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Chess laws, rules, and competition oversight</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Player preparation for competitive environments</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Discipline, sportsmanship, and character development</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Event planning and stakeholder coordination</span>
              </div>
            </div>
          </section>

          {/* Coaching Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              COACHING EXPERIENCE
            </h2>
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-charcoal)]">
                    Chess Coach – Youth & Schools
                  </h3>
                  <p className="text-gray-600">Nigeria</p>
                </div>
                <span className="text-gray-600 font-medium">Ongoing</span>
              </div>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Provide structured chess coaching to children and teenagers in both primary and secondary schools.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Deliver private one-on-one coaching sessions tailored to individual learning pace and ability.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Conduct group coaching sessions focused on chess fundamentals, tactics, opening principles, and basic endgames.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Prepare students for school-level and open chess tournaments.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Emphasize discipline, patience, logical thinking, and confidence in decision-making.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Adapt coaching methods to suit beginners, intermediate players, and diverse learning needs.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Inclusive Chess Education - Special Section */}
          <section className="mb-8 bg-gray-50 rounded-lg p-6 border-l-4 border-[var(--color-deep-green)]">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
              INCLUSIVE CHESS EDUCATION & SPECIAL CARE SUPPORT
            </h2>
            <div className="space-y-4 text-[var(--color-charcoal)] leading-relaxed">
              <p>
                In addition to mainstream youth coaching, I provide inclusive chess instruction for children who require special care and structured support. Chess is used primarily as a developmental and educational tool rather than a purely competitive activity.
              </p>
              <p>
                My teaching approach prioritizes patience, clarity, routine, and emotional safety, allowing each child to engage with chess at a comfortable and supportive pace.
              </p>
              
              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--color-charcoal)] mb-3">Target Support Groups</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Children with learning difficulties</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Children with attention and concentration challenges</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Children who benefit from structured, routine-based learning</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Children who require calm, low-pressure cognitive engagement</span>
                  </li>
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--color-charcoal)] mb-3">Instructional Approach</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">One-on-one or very small group coaching sessions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Simplified explanations with step-by-step progression</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Short, focused lessons with appropriate breaks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Emphasis on understanding, routine, and positive reinforcement</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Focus on engagement and development rather than competition</span>
                  </li>
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--color-charcoal)] mb-3">Developmental Benefits Through Chess</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Improved attention span and sustained focus</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Better emotional regulation within structured activities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Increased confidence through guided decision-making</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-deep-green)] mr-2 font-bold">•</span>
                    <span className="text-[var(--color-charcoal)]">Development of patience, self-control, and consistency</span>
                  </li>
                </ul>
              </div>

              <p className="mt-4 italic text-[var(--color-charcoal)]">
                Where appropriate, I work in collaboration with parents and caregivers to ensure chess instruction aligns with each child's comfort level, learning capacity, and overall well-being.
              </p>
            </div>
          </section>

          {/* Tournament Organization Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              TOURNAMENT ORGANIZATION EXPERIENCE
            </h2>
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-charcoal)]">
                    Founder & Organizer
                  </h3>
                  <p className="text-gray-600 font-medium">Knights of Tomorrow Chess Championship</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Conceptualized and organized a youth-focused chess championship aimed at developing young players through competitive and educational engagement.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Designed the event structure, age categories, and schedule.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Managed player registration and coordination.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Oversaw tournament operations and ensured fair play and discipline.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Coordinated prizes including trophies, medals, and certificates.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Successfully hosted 68 child participants across two age categories: 6–11 years and 12–17 years.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Integrated additional intellectual and creative activities such as trivia, poetry, play, and debate to encourage holistic development.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Collaborated with sponsors and partners to support and deliver the event successfully.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Arbiter & Officiating Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              ARBITER & OFFICIATING EXPERIENCE
            </h2>
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-charcoal)]">
                    National Chess Arbiter
                  </h3>
                  <p className="text-gray-600 font-medium">Nigerian Chess Arbiters Association</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Certified National Chess Arbiter.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Financial member of the Nigerian Chess Arbiters Association.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Apply official chess laws and regulations during competitions.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Support fair play, discipline, and professionalism in youth chess events.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Assist with tournament structure, time controls, and dispute resolution.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2">•</span>
                  <span>Ensure adherence to ethical and procedural standards in chess competitions.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Event Management & Administration */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              EVENT MANAGEMENT & ADMINISTRATION
            </h2>
            <ul className="space-y-2 text-gray-700 ml-4">
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Planning and execution of chess tournaments and youth chess events.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Time control management, including rapid formats.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Player pairing coordination and round management.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Certificate, medal, and trophy administration.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Communication with schools, parents, sponsors, and chess stakeholders.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Managing logistical challenges during competitive events.</span>
              </li>
            </ul>
          </section>

          {/* Target Groups & Specialization */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              TARGET GROUPS & SPECIALIZATION
            </h2>
            <div className="grid md:grid-cols-2 gap-3 text-gray-700">
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Children aged 6–11 years</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Teenagers aged 12–17 years</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Primary schools</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Secondary schools</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Community chess clubs</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Youth development programs</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Inclusive and special-care learning environments</span>
              </div>
            </div>
          </section>

          {/* Achievements & Impact */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              ACHIEVEMENTS & IMPACT
            </h2>
            <ul className="space-y-2 text-gray-700 ml-4">
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Successfully organized and delivered a youth chess championship with strong participation and positive feedback.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Trained and mentored young players in structured chess learning environments.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Supported inclusive chess education for children requiring special care.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Contributed to grassroots chess development through coaching, event organization, and officiating.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Built trust with parents, schools, sponsors, and partners through professionalism and consistency.</span>
              </li>
            </ul>
          </section>

          {/* Professional Affiliations */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              PROFESSIONAL AFFILIATIONS
            </h2>
            <p className="text-gray-700">
              Nigerian Chess Arbiters Association — Financial Member
            </p>
          </section>

          {/* Coaching Philosophy */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              COACHING PHILOSOPHY
            </h2>
            <p className="text-gray-700 mb-3">My coaching philosophy balances technical chess instruction with personal development. I prioritize:</p>
            <ul className="space-y-2 text-gray-700 ml-4">
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Strong fundamentals before complexity</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Structured and patient learning</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Respect for opponents, officials, and rules</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Emotional control during both wins and losses</span>
              </li>
              <li className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Growth beyond the chessboard</span>
              </li>
            </ul>
          </section>

          {/* Availability & Services */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              AVAILABILITY & SERVICES
            </h2>
            <div className="grid md:grid-cols-2 gap-3 text-gray-700">
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Private chess coaching</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Group and school chess programs</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Inclusive chess instruction</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Tournament organization and officiating</span>
              </div>
              <div className="flex items-start">
                <span className="text-[var(--color-gold)] mr-2">•</span>
                <span>Youth chess development partnerships</span>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-300 pb-2">
              CONTACT INFORMATION
            </h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-[var(--color-gold)] mr-3" />
                <a href="tel:09014387043" className="hover:text-[var(--color-charcoal)] hover:underline">
                  Phone / WhatsApp: 09014387043
                </a>
              </div>
              <p>Location: Nigeria</p>
              <p>Open to: Local and international opportunities</p>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t-2 border-[var(--color-gold)] pt-6 mt-8">
            <p className="text-center text-lg font-semibold text-[var(--color-charcoal)]">
              Available for UK and International Opportunities
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}

