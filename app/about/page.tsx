import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Music, Users, Shield, Star } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Music,
      title: "Kualitas Terbaik",
      description: "Studio musik dengan peralatan profesional dan akustik terbaik"
    },
    {
      icon: Users,
      title: "Layanan Ramah",
      description: "Tim yang siap membantu kebutuhan recording dan latihan Anda"
    },
    {
      icon: Shield,
      title: "Terpercaya",
      description: "Sistem booking yang aman dan transparan"
    },
    {
      icon: Star,
      title: "Kepuasan Pelanggan",
      description: "Ribuan musisi puas dengan layanan kami"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20">
          <div className="container max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Tentang Kami</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Platform booking studio musik terpercaya di Indonesia, menghubungkan musisi dengan studio berkualitas
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold mb-6">Cerita Kami</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                StudioRent didirikan dengan misi untuk mempermudah musisi dalam mencari dan menyewa studio musik berkualitas. 
                Kami memahami betapa pentingnya memiliki ruang yang tepat untuk berlatih, merekam, dan mengembangkan karya musik.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform kami menghubungkan ribuan musisi dengan studio-studio terbaik di seluruh Indonesia. 
                Dengan sistem booking yang mudah dan transparan, kami memastikan setiap sesi musik Anda berjalan lancar.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Bergabunglah dengan komunitas musisi yang terus berkembang dan temukan studio musik impian Anda hari ini.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/50">
          <div className="container max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Nilai-Nilai Kami</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title}>
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">50+</p>
                <p className="text-muted-foreground">Studio Partner</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">10,000+</p>
                <p className="text-muted-foreground">Booking Selesai</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">5,000+</p>
                <p className="text-muted-foreground">Musisi Puas</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
