import Link from "next/link";
import { Calendar, MapPin, Users, Heart, Award, Phone, CheckCircle2 } from "lucide-react";

export default function Events() {
  return (
    <main className="w-full">
      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-6">
            Events & Projects
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-4">
            I am committed to using chess as a tool for youth development, education, and social impact. Over the years, I have organized competitive events, implemented school programs, and contributed to communities through voluntary and pro bono chess services.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            My projects focus on skill development, character building, and inclusion, reaching children from all backgrounds—including underserved communities and children requiring special care.
          </p>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Project 1: Knights of Tomorrow Chess Championship */}
            <div className="bg-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-[var(--color-gold)] overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center">
                <Award className="w-24 h-24 text-[var(--color-gold)] opacity-80" />
                <div className="absolute top-4 right-4 bg-[var(--color-gold)] text-[var(--color-charcoal)] px-3 py-1 rounded-full text-sm font-bold">
                  Featured Event
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  Knights of Tomorrow Chess Championship
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>2024</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>Nigeria</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>68 children</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    A youth-focused chess tournament designed to combine competition, learning, and personal development. The event included age categories for 6–11 years & 12–17 years, with activities including chess tournament, trivia, poetry, play, and debate.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Sponsors & Partners:</p>
                    <p className="text-sm text-gray-600">
                      Boram Foods Limited, Ginger Up, Empawatech, KeenChess, Ikorodu Chess Club, Landmark Boulevard, ABJ Stores, Designed by Harry, Tiey Signatures
                    </p>
                  </div>
                  <div className="bg-[var(--color-gold)] bg-opacity-90 rounded-lg p-3 border-l-4 border-[var(--color-charcoal)]">
                    <p className="text-sm font-semibold text-[var(--color-charcoal)] mb-1">Impact:</p>
                    <ul className="text-sm text-[var(--color-charcoal)] space-y-1">
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Introduced young players to structured chess competitions</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Promoted teamwork, discipline, and creative thinking</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Strengthened community engagement through chess</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 2: Akoko Community, Ondo State */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)] overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center">
                <Heart className="w-24 h-24 text-[var(--color-gold)] opacity-80" />
                <div className="absolute top-4 right-4 bg-[var(--color-deep-green)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Volunteer
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  Voluntary Service – Akoko Community
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[var(--color-deep-green)]" />
                    <span>April 2024</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[var(--color-deep-green)]" />
                    <span>Ondo State, Nigeria</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    As part of my commitment to giving back, I conducted voluntary chess sessions in Akoko community, teaching children the fundamentals of chess and the value of discipline, strategy, and patience.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Activities:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Chess workshops for primary and secondary students</li>
                      <li>• Interactive lessons designed to stimulate logical thinking</li>
                      <li>• Mentorship sessions to inspire goal-setting and self-confidence</li>
                    </ul>
                  </div>
                  <div className="bg-[var(--color-deep-green)] bg-opacity-90 rounded-lg p-3 border-l-4 border-[var(--color-gold)]">
                    <p className="text-sm font-semibold text-[var(--color-gold)] mb-1">Impact:</p>
                    <ul className="text-sm text-white space-y-1">
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Introduced chess to children with limited access to structured learning</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Fostered problem-solving skills and focus</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Strengthened community awareness about chess as a developmental tool</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 3: Government Model College, Ikorodu */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)] overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center">
                <Users className="w-24 h-24 text-[var(--color-gold)] opacity-80" />
                <div className="absolute top-4 right-4 bg-[var(--color-gold)] text-[var(--color-charcoal)] px-3 py-1 rounded-full text-sm font-semibold">
                  Volunteer
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  Government Model College, Ikorodu
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>2024</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>Ikorodu, Lagos State</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    I conducted voluntary chess coaching at Government Model College, Ikorodu, engaging students in structured chess sessions and personal development activities.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Activities:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Group and one-on-one coaching sessions</li>
                      <li>• Introduction to chess rules, tactics, and strategic thinking</li>
                      <li>• Mentorship on patience, decision-making, and teamwork</li>
                    </ul>
                  </div>
                  <div className="bg-[var(--color-gold)] bg-opacity-90 rounded-lg p-3 border-l-4 border-[var(--color-charcoal)]">
                    <p className="text-sm font-semibold text-[var(--color-charcoal)] mb-1">Impact:</p>
                    <ul className="text-sm text-[var(--color-charcoal)] space-y-1">
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Encouraged students to explore chess as both recreational and educational activity</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Improved concentration and strategic thinking among participants</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Built interest in chess as a school-level extracurricular activity</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 4: Orphanage Homes Ikorodu */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)] overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center">
                <Heart className="w-24 h-24 text-[var(--color-gold)] opacity-80" />
                <div className="absolute top-4 right-4 bg-[var(--color-deep-green)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Community Service
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  Teaching at Orphanage Homes, Ikorodu
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[var(--color-deep-green)]" />
                    <span>2024</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[var(--color-deep-green)]" />
                    <span>Ikorodu, Lagos State</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    I visited orphanage homes in Ikorodu, providing chess coaching and mentorship to children in need of educational enrichment and recreational engagement.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Activities:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• One-on-one and small group chess sessions</li>
                      <li>• Introduction to basic chess concepts and problem-solving exercises</li>
                      <li>• Life skills mentorship focusing on patience, planning, and decision-making</li>
                    </ul>
                  </div>
                  <div className="bg-[var(--color-deep-green)] bg-opacity-90 rounded-lg p-3 border-l-4 border-[var(--color-gold)]">
                    <p className="text-sm font-semibold text-[var(--color-gold)] mb-1">Impact:</p>
                    <ul className="text-sm text-white space-y-1">
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Provided intellectually stimulating activity to underprivileged children</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Boosted confidence and focus among participants</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Offered structured learning environment for children without access to formal chess coaching</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 5: Pro Bono Service - Lekki Public School */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)] overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center">
                <Users className="w-24 h-24 text-[var(--color-gold)] opacity-80" />
                <div className="absolute top-4 right-4 bg-[var(--color-gold)] text-[var(--color-charcoal)] px-3 py-1 rounded-full text-sm font-semibold">
                  Ongoing
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  Pro Bono Service – Public School, Lekki
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>2025 – Present</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
                    <span>Lekki, Lagos State</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    I provide pro bono chess coaching at a public school in Lekki, Nigeria, helping students develop their chess skills while learning valuable life skills.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Activities:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Weekly group coaching sessions</li>
                      <li>• Preparation for school-level competitions</li>
                      <li>• Inclusive coaching for children with varying skill levels</li>
                      <li>• Mentorship on discipline, focus, and teamwork</li>
                    </ul>
                  </div>
                  <div className="bg-[var(--color-gold)] bg-opacity-90 rounded-lg p-3 border-l-4 border-[var(--color-charcoal)]">
                    <p className="text-sm font-semibold text-[var(--color-charcoal)] mb-1">Impact:</p>
                    <ul className="text-sm text-[var(--color-charcoal)] space-y-1">
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Improved students' chess abilities and strategic thinking</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Encouraged interest in competitive chess among public school students</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-charcoal)] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Supported holistic development and inclusion in extracurricular activities</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 6: Community & Educational Outreach */}
            <div className="md:col-span-2 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] rounded-xl shadow-xl p-8 text-white">
              <div className="flex items-center mb-6">
                <Award className="w-10 h-10 text-[var(--color-gold)] mr-4" />
                <h2 className="text-2xl md:text-3xl font-bold">
                  Community & Educational Outreach Projects
                </h2>
              </div>
              <div className="bg-white rounded-lg p-6 mb-6">
                <p className="text-lg text-[var(--color-charcoal)] font-semibold mb-4 leading-relaxed">
                  Other projects include:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Organizing inter-school chess tournaments for primary and secondary students</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Mentoring youth in chess clubs to develop both skill and character</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Coordinating workshops combining chess with creative and educational activities</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Supporting children with special needs through adaptive chess teaching</span>
                  </div>
                </div>
                <div className="bg-[var(--color-gold)] bg-opacity-90 rounded-lg p-4 border border-[var(--color-gold)]">
                  <p className="font-semibold text-[var(--color-charcoal)] mb-2">Impact:</p>
                  <ul className="text-[var(--color-charcoal)] space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-charcoal)] mr-3 mt-0.5 flex-shrink-0" />
                      <span>Encouraged widespread participation in chess at grassroots levels</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-charcoal)] mr-3 mt-0.5 flex-shrink-0" />
                      <span>Developed students' critical thinking, problem-solving, and emotional regulation skills</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-charcoal)] mr-3 mt-0.5 flex-shrink-0" />
                      <span>Strengthened relationships with schools, parents, and community organizations</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Future & Ongoing Projects */}
            <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-8 border-2 border-[var(--color-gold)]">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-charcoal)] mb-6">
                Future & Ongoing Projects
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Expansion of inclusive chess programs for children with special needs</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Introduction of structured chess mentorship in more underserved communities</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Collaboration with schools and community organizations to integrate chess into academic programs</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Organizing larger youth chess competitions and workshops to encourage nationwide participation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-[var(--color-gold)]">
            <p className="text-xl text-gray-700 leading-relaxed text-center">
              Through my events and projects, I aim to make chess accessible, engaging, and impactful for all children. Whether in competitive tournaments, school programs, or voluntary community services, my goal is to develop strategic thinkers, disciplined learners, and confident young minds—<strong className="text-[var(--color-charcoal)]">one move at a time</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-charcoal)] to-[var(--color-deep-green)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            If you are a school, organization, sponsor, or community leader, I welcome collaboration on chess projects that educate, empower, and inspire children.
          </p>
          <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm border border-white border-opacity-20 inline-block">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Phone className="w-6 h-6 text-[var(--color-gold)]" />
              <h3 className="text-2xl font-semibold">Get in Touch</h3>
            </div>
            <a
              href="tel:09014387043"
              className="text-3xl md:text-4xl font-bold text-[var(--color-gold)] hover:underline transition-all"
            >
              09014387043
            </a>
            <p className="text-gray-300 mt-2 text-sm">Phone / WhatsApp</p>
          </div>
        </div>
      </section>
    </main>
  );
}

