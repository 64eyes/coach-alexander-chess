import Link from "next/link";
import { 
  User, 
  School, 
  Users, 
  Trophy, 
  Heart, 
  Target,
  CheckCircle2,
  Phone,
  Award,
  Brain,
  GraduationCap,
  Gavel,
  Scale
} from "lucide-react";

export default function Services() {
  return (
    <main className="w-full">
      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-6">
            Services
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-4">
            Chess is more than a game—it is a tool for mental growth, discipline, and strategic thinking. Through carefully structured coaching, I help children, teenagers, and schools not only improve their chess skills but also develop confidence, focus, and character.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            My services are designed for mainstream students, school programs, competitive players, and children requiring special care or inclusive support.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Service 1: Private Chess Coaching */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)]">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                Private Chess Coaching
              </h2>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-gray-600 mb-4">Individual students, beginners, intermediate players, and competitive learners.</p>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">What you get:</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>One-on-one coaching tailored to skill level and age (6–17 years)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Structured lessons covering fundamentals, tactics, openings, endgames, and strategic thinking</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Mentorship in concentration, patience, and decision-making</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Flexible online or in-person sessions</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">Benefits:</p>
                <p className="text-gray-600">Students gain a strong foundation in chess, improve critical thinking, and build confidence in competitive play.</p>
              </div>
            </div>

            {/* Service 2: School Chess Programs */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)]">
              <div className="w-14 h-14 bg-[var(--color-deep-green)] rounded-lg flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                School Chess Programs
              </h2>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-gray-600 mb-4">Primary and secondary schools, teachers, and student groups.</p>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">What you get:</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Customized chess curriculum suitable for beginners or competitive school teams</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Group training sessions for students</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Age-appropriate lesson plans and exercises</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Guidance for inter-school tournaments and competitions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Coaching that promotes teamwork, discipline, and problem-solving skills</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">Benefits:</p>
                <p className="text-gray-600">Schools get a professional chess program that develops students academically, socially, and emotionally.</p>
              </div>
            </div>

            {/* Service 3: Group & Club Training */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)]">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                Group & Club Training
              </h2>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-gray-600 mb-4">Chess clubs, community groups, and youth organizations.</p>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">What you get:</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Small or large group training sessions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Chess strategy workshops, opening lessons, and tactics training</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Rapid and classical chess practice sessions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Fun and educational chess challenges, quizzes, and mini-tournaments</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">Benefits:</p>
                <p className="text-gray-600">Groups benefit from structured chess activities that encourage collaboration, critical thinking, and friendly competition.</p>
              </div>
            </div>

            {/* Service 4: Tournament Organization & Arbitration */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)]">
              <div className="w-14 h-14 bg-[var(--color-deep-green)] rounded-lg flex items-center justify-center mb-6">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                Tournament Organization & Arbitration
              </h2>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-gray-600 mb-4">Schools, clubs, communities, and event sponsors.</p>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">What you get:</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Full planning and execution of youth chess tournaments</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Age-based categories, pairing management, and time control enforcement</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Fair play enforcement, scoring, and prize management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-deep-green)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Integration of fun educational activities (trivia, debates, poetry) alongside chess</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">Benefits:</p>
                <p className="text-gray-600">Events run smoothly and professionally, giving participants competitive exposure and confidence.</p>
              </div>
            </div>

            {/* Service 5: Inclusive & Special-Care Chess - HIGHLIGHTED/CRITICAL */}
            <div className="md:col-span-2 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] rounded-xl p-8 shadow-2xl border-4 border-[var(--color-gold)] transform scale-105 md:scale-100">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mr-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Inclusive & Special-Care Chess Coaching
                  </h2>
                  <span className="inline-block bg-[var(--color-gold)] text-[var(--color-charcoal)] px-4 py-1 rounded-full text-sm font-semibold">
                    CRITICAL SERVICE
                  </span>
                </div>
              </div>
              <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 mb-6">
                <p className="font-semibold text-[var(--color-gold)] mb-2 text-lg">Who it's for:</p>
                <p className="text-white mb-6 text-lg">Children with learning difficulties, attention challenges, or special needs.</p>
                
                <p className="font-semibold text-[var(--color-gold)] mb-3 text-lg">What you get:</p>
                <ul className="space-y-3 text-white mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">Individual or small-group sessions adapted to learning pace and attention span</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">Simplified, step-by-step instruction with short, focused lessons</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">Positive reinforcement and supportive, low-pressure learning environment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">Collaboration with parents or caregivers for optimal learning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">Focus on cognitive development, emotional regulation, and confidence-building rather than competition</span>
                  </li>
                </ul>
                
                <div className="bg-[var(--color-gold)] bg-opacity-90 rounded-lg p-4 border border-[var(--color-gold)]">
                  <p className="font-semibold text-[var(--color-charcoal)] mb-2 text-lg">Benefits:</p>
                  <p className="text-[var(--color-charcoal)] text-lg leading-relaxed">
                    Children gain attention, patience, emotional control, and self-confidence. Chess becomes a tool for learning, personal growth, and structured mental engagement.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-4 border border-[var(--color-gold)] border-opacity-30">
                <p className="text-white text-sm italic">
                  <strong className="text-[var(--color-gold)]">Focus:</strong> Patience, routine, emotional safety
                </p>
              </div>
            </div>

            {/* Service 6: Youth Development */}
            <div className="md:col-span-2 bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)]">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mr-4">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)]">
                  Youth Development & Character Building Through Chess
                </h2>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-gray-600 mb-6">All students, schools, and community programs.</p>
              </div>
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-3">What you get:</p>
                <p className="text-gray-600 mb-4">Chess-based programs emphasizing life skills such as:</p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Decision-making under pressure</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Problem-solving</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Emotional regulation</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Discipline and perseverance</span>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-600 mb-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>Activities that combine chess with critical thinking exercises, creative challenges, and mentorship</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>A holistic approach integrating chess and personal development</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">Benefits:</p>
                <p className="text-gray-600">Students not only improve at chess but develop skills that translate to academics, social interactions, and long-term personal growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-12 text-center">
            Why Choose My Services?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="flex items-start">
              <Award className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <p className="text-gray-700">Certified National Chess Arbiter and financial member of the Nigerian Chess Arbiters Association</p>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <p className="text-gray-700">Experienced in youth coaching, tournament organization, and inclusive chess education</p>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <p className="text-gray-700">Proven track record organizing successful events like the Knights of Tomorrow Chess Championship</p>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <p className="text-gray-700">Passionate about mentorship, discipline, and holistic child development</p>
            </div>
            <div className="flex items-start md:col-span-2">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <p className="text-gray-700">Flexible coaching formats: online, in-person, private, or group sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-charcoal)] to-[var(--color-deep-green)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Build Strategic Thinkers Together
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Whether you are a parent, school, club, or organization, I am ready to help develop strategic thinkers, confident learners, and disciplined players.
          </p>
          <p className="text-lg text-gray-200 mb-8">
            Contact me today to book coaching, schedule a school program, or organize a tournament.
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

