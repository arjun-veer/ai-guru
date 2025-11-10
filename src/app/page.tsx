import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const features = [
    {
      icon: '💬',
      title: 'AI Chat Assistant',
      description: 'Get instant help with your studies through intelligent conversation',
    },
    {
      icon: '🎥',
      title: 'Video Explanations',
      description: 'Watch AI-generated videos that explain complex topics simply',
    },
    {
      icon: '🎙️',
      title: 'Audio Podcasts',
      description: 'Learn through engaging conversations and discussions',
    },
    {
      icon: '📇',
      title: 'Smart Flashcards',
      description: 'Master concepts with spaced repetition learning',
    },
    {
      icon: '📝',
      title: 'Interactive Quizzes',
      description: 'Test your knowledge and track your progress',
    },
    {
      icon: '🤖',
      title: 'AI Guru Voice',
      description: 'Have natural voice conversations with your AI tutor',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-7xl mb-6">🎓</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Welcome to AI Guru
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Your Personal AI-Powered Learning Companion for NCERT Curriculum
          </p>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
            Designed for students of Classes 5-10, AI Guru combines textbook learning with 
            cutting-edge AI tools to make education interactive, engaging, and effective.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6">
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Powerful Learning Tools
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">5-10</div>
            <div className="text-gray-600">Grades Supported</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">4+</div>
            <div className="text-gray-600">Subjects Available</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">7</div>
            <div className="text-gray-600">Learning Tools</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Learning?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students already learning smarter with AI Guru
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Start Learning Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600">
        <p>&copy; 2025 AI Guru. All rights reserved.</p>
        <p className="mt-2">Made with ❤️ for NCERT Students</p>
      </footer>
    </div>
  );
}
