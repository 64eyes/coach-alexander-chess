import Link from "next/link";
import { 
  Users, 
  School, 
  Trophy, 
  Scale, 
  CheckCircle2, 
  Phone,
  ChessKing,
  Brain,
  GraduationCap,
  Gavel
} from "lucide-react";
import ProfileCard from "./components/ProfileCard";

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-charcoal)] mb-6 leading-tight">
                Building Young Minds Through Chess
          </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                I am Coach Alexander Aina, a chess coach and national arbiter dedicated to developing children and young people through structured chess training, competitive play, and character development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Book a Coaching Session
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-[var(--color-gold)] text-[var(--color-charcoal)] rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Partner With Me
                </Link>
              </div>
            </div>
            
            {/* Right: Professional Profile Card */}
            <div className="flex justify-center items-center">
              <ProfileCard variant="home" />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Chess is more than a game—it is a powerful educational tool. Through chess, children learn discipline, patience, logical thinking, and confidence in decision-making.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              As a chess coach and certified national arbiter, I work with children in both primary and secondary schools, helping them grow not only as chess players but as focused, confident, and thoughtful individuals. My approach combines structured training, competitive exposure, and mentorship to ensure long-term development.
            </p>
            
            <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-[var(--color-gold)]">
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-6">
                Who I Work With
              </h2>
              <p className="text-gray-700 mb-4">I provide chess training and services for:</p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span>Children aged 6–17 years</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span>Primary and secondary schools</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span>Parents seeking structured chess education for their children</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span>Chess clubs and community programs</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                  <span>Organizations interested in youth chess development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              What I Do
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive chess services for youth development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service Card 1: Chess Coaching */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)]">
              <div className="w-12 h-12 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-3">
                Chess Coaching
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Private and group chess coaching designed to build strong fundamentals, improve game understanding, and develop competitive confidence. Sessions are structured to match each child's age and level.
              </p>
            </div>

            {/* Service Card 2: School Programs */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)]">
              <div className="w-12 h-12 bg-[var(--color-deep-green)] rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-3">
                School Programs
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Work with schools to implement chess programs that support academic growth, discipline, and teamwork. Programs can be tailored for beginners or competitive school teams.
              </p>
            </div>

            {/* Service Card 3: Tournament Organization */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-gold)]">
              <div className="w-12 h-12 bg-[var(--color-gold)] rounded-lg flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-3">
                Tournament Organization
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Organize and manage youth chess tournaments that provide students with real competitive experience in a supportive environment. These events help young players apply what they have learned in training.
              </p>
            </div>

            {/* Service Card 4: Arbiter Support */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-[var(--color-deep-green)]">
              <div className="w-12 h-12 bg-[var(--color-deep-green)] rounded-lg flex items-center justify-center mb-4">
                <Gavel className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-3">
                Arbiter & Competition Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                As a national arbiter and financial member of the Nigerian Chess Arbiters Association, I provide professional oversight and structure for chess competitions, especially youth events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust/Credentials Section */}
      <section className="py-16 md:py-24 bg-[var(--color-charcoal)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience & Credentials
            </h2>
            <p className="text-xl text-gray-300">
              Trusted expertise in chess coaching and arbitration
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-gold)] mb-4" />
              <p className="text-lg text-white font-medium">Chess Coach with experience training children and teenagers</p>
            </div>
            <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-gold)] mb-4" />
              <p className="text-lg text-white font-medium">Certified National Chess Arbiter</p>
            </div>
            <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-gold)] mb-4" />
              <p className="text-lg text-white font-medium">Financial member of the Nigerian Chess Arbiters Association</p>
            </div>
            <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-gold)] mb-4" />
              <p className="text-lg text-white font-medium">Organizer of the Knights of Tomorrow Chess Championship</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="max-w-4xl">
              <div className="flex items-center mb-6">
                <Trophy className="w-10 h-10 text-[var(--color-gold)] mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold">
                  Knights of Tomorrow Chess Championship
                </h2>
              </div>
              
              <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                The Knights of Tomorrow Chess Championship is a youth-focused chess event created to inspire excellence, discipline, and confidence in young players.
              </p>
              
              <div className="bg-[var(--color-charcoal)] bg-opacity-80 rounded-lg p-6 border border-[var(--color-gold)] border-opacity-30 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[var(--color-gold)]">
                  The championship features:
                </h3>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span>Competitive chess tournaments</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span>Age-based categories (6–11 years and 12–17 years)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span>Educational and creative activities alongside chess</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-1 flex-shrink-0" />
                    <span>Trophies, medals, and certificates for participants</span>
                  </li>
                </ul>
              </div>
              
              <p className="text-lg text-gray-100">
                The event has successfully brought together dozens of young players, parents, schools, and sponsors, creating a positive and impactful chess environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section (Optional but nice to have) */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] text-center mb-12">
            Why Choose Me
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[var(--color-charcoal)] mb-2">Strong focus on youth development</h3>
                <p className="text-gray-600">Dedicated to nurturing young minds through chess</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[var(--color-charcoal)] mb-2">Structured, patient coaching style</h3>
                <p className="text-gray-600">Approach that builds confidence and skills systematically</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[var(--color-charcoal)] mb-2">Experience with school-age children</h3>
                <p className="text-gray-600">Proven track record working with primary and secondary students</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[var(--color-charcoal)] mb-2">Balanced emphasis on learning and character</h3>
                <p className="text-gray-600">Holistic development beyond just chess skills</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-charcoal)] to-[var(--color-deep-green)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let's build the next generation of strategic thinkers
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Whether you are a parent, school, or organization, I am open to working with you to develop chess skills and strong minds.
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
          
          <p className="text-lg text-gray-200 mt-8 italic">
            One move at a time.
          </p>
        </div>
      </section>
      </main>
  );
}
