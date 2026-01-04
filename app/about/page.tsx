import { CheckCircle2, GraduationCap, Users, Target, Award } from "lucide-react";
import ProfileCard from "../components/ProfileCard";

export default function About() {
  return (
    <main className="w-full">
      {/* Introduction Section - Split Layout */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-6">
                About Me
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                My name is Coach Alexander Aina, a chess coach and certified national arbiter with a strong commitment to youth development through chess. I work primarily with children and teenagers, using chess as a structured tool to develop discipline, critical thinking, confidence, and emotional control.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                To me, chess is not just a competitive sport—it is an educational framework that trains the mind for life. My coaching philosophy is built around the belief that when young people learn how to think clearly, plan ahead, and take responsibility for their decisions on the chessboard, those same skills naturally transfer into academics and everyday life.
              </p>
            </div>
            
            {/* Right: Professional Profile Card */}
            <div className="flex justify-center">
              <ProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* My Chess Journey Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
            My Chess Journey
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              My journey into chess coaching grew from both passion and purpose. Over the years, I have worked closely with children in primary and secondary schools, guiding them from basic understanding of the game to structured competitive play. Through consistent coaching, training sessions, and tournaments, I have seen how chess positively shapes children's thinking patterns, patience, and self-confidence.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              As my involvement in chess deepened, I expanded beyond coaching into tournament organization and officiating, gaining hands-on experience in managing competitions, enforcing fair play, and maintaining professional standards in youth events.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Credentials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8 text-center">
            Professional Credentials
          </h2>
          <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-[var(--color-gold)]">
            <div className="flex items-start mb-6">
              <Award className="w-8 h-8 text-[var(--color-gold)] mr-4 mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  I am a <strong className="text-[var(--color-charcoal)]">certified National Chess Arbiter</strong> and a financial member of the <strong className="text-[var(--color-charcoal)]">Nigerian Chess Arbiters Association</strong>. This role has strengthened my understanding of chess laws, tournament structure, and ethical competition, allowing me to contribute not only as a coach but also as a professional official within the chess community.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  My combined experience as a coach and arbiter enables me to prepare students not just to play chess, but to understand the rules, structure, and discipline of competitive environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Youth Development Focus Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
            Youth Development Focus
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            My work is intentionally centered on children and young people aged 6–17 years. I specialize in teaching chess in a way that is age-appropriate, engaging, and structured.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 font-semibold">
            Key areas I emphasize include:
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Logical and strategic thinking</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Decision-making under pressure</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Emotional discipline and patience</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Sportsmanship and respect</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Confidence through preparation</span>
            </div>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            I strongly believe that chess should be taught with clarity and simplicity, especially for young learners. My coaching style avoids unnecessary complexity and focuses on strong foundations that allow students to grow steadily over time.
          </p>
        </div>
      </section>

      {/* Knights of Tomorrow Initiative */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
            Knights of Tomorrow Initiative
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              In line with my commitment to youth development, I founded and organized the <strong className="text-[var(--color-charcoal)]">Knights of Tomorrow Chess Championship</strong>, a youth-focused chess event designed to expose children to competitive chess in a supportive and educational environment.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The championship catered to two age categories—6–11 years and 12–17 years—and brought together dozens of young players from different backgrounds. Beyond competitive play, the event incorporated creative and intellectual activities such as trivia, poetry, play, and debate, reinforcing the idea that chess development can coexist with broader personal growth.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The success of this initiative affirmed my belief that well-structured chess programs can positively impact young minds when delivered with purpose and professionalism.
            </p>
          </div>
        </div>
      </section>

      {/* Coaching Philosophy Section - Boxed/Highlighted */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-12 text-center">
            Coaching Philosophy
          </h2>
          <div className="bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <p className="text-xl text-center mb-12 text-gray-100">
              My approach to coaching is built on three core principles:
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[var(--color-gold)]">Structure</h3>
                <p className="text-gray-100 leading-relaxed">
                  Every student benefits from a clear training structure. Lessons are designed to build step-by-step understanding rather than rushed progress.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[var(--color-gold)]">Discipline</h3>
                <p className="text-gray-100 leading-relaxed">
                  Chess teaches responsibility for one's decisions. I emphasize focus, respect, and consistency in both training and competition.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[var(--color-gold)]">Growth Beyond the Board</h3>
                <p className="text-gray-100 leading-relaxed">
                  While improving chess skill is important, my ultimate goal is to help students become better thinkers, learners, and individuals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working With Me Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
            Working With Me
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I work with:
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Individual students (private coaching)</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Groups and chess clubs</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Primary and secondary schools</span>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Organizations interested in youth chess development</span>
            </div>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            I am open to collaborations, partnerships, and opportunities that align with my vision of using chess as a tool for education and character development—both locally and internationally.
          </p>
        </div>
      </section>

      {/* Looking Ahead Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
            Looking Ahead
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            As I continue to grow professionally, my long-term vision includes expanding chess education programs, developing structured training systems, and engaging with international chess and educational communities. I am particularly interested in opportunities that combine chess, education, and youth development within structured academic and professional environments.
          </p>
        </div>
      </section>

      {/* Closing Statement - Blockquote Style */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <blockquote className="border-l-4 border-[var(--color-gold)] pl-8 py-4 my-8 bg-white rounded-r-xl shadow-lg">
            <p className="text-xl md:text-2xl text-[var(--color-charcoal)] leading-relaxed mb-6 italic">
              Chess has the power to shape how young people think, plan, and respond to challenges. My role as a coach and arbiter is to guide that process with clarity, integrity, and purpose.
            </p>
            <footer className="text-lg font-semibold text-[var(--color-charcoal)]">
              One move at a time, strong minds are built.
            </footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
}

