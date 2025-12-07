import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { StudioCard } from "@/components/studios/StudioCard";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Music, Shield, Clock, Star, ArrowRight, Check } from "lucide-react";
import { studiosApi } from "@/lib/api";

export default async function HomePage() {
  const { data: studios } = await studiosApi.getAll({ limit: 4 });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <Badge variant="outline" className="px-4 py-1">
                Platform Booking Studio Terpercaya
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Temukan Studio Musik
                <span className="text-primary"> Impian </span>
                Anda
              </h1>
              <p className="text-xl text-muted-foreground">
                Booking studio musik profesional dengan mudah. Equipment lengkap, fasilitas modern, dan harga terjangkau.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="text-lg">
                  <Link href="/studios">
                    Jelajahi Studio
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg">
                  <Link href="/about">Pelajari Lebih Lanjut</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Studios */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Studio Populer</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Pilihan studio terbaik dengan rating tinggi dan fasilitas lengkap
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {studios.map((studio) => (
                <StudioCard key={studio.id} studio={studio} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" variant="outline" asChild>
                <Link href="/studios">
                  Lihat Semua Studio
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Mengapa Memilih Kami?</h2>
              <p className="text-lg text-muted-foreground">
                Kemudahan dan kepercayaan adalah prioritas kami
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Music className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Equipment Lengkap</h3>
                <p className="text-muted-foreground">
                  Semua studio dilengkapi dengan peralatan berkualitas tinggi dari brand ternama
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Pembayaran Aman</h3>
                <p className="text-muted-foreground">
                  Sistem pembayaran terintegrasi dengan payment gateway terpercaya
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Booking Mudah</h3>
                <p className="text-muted-foreground">
                  Proses booking cepat dan mudah, hanya butuh beberapa klik saja
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Studio Terverifikasi</h3>
                <p className="text-muted-foreground">
                  Semua studio telah diverifikasi dan memiliki rating dari pengguna
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Cara Booking</h2>
              <p className="text-lg text-muted-foreground">
                Hanya 4 langkah mudah untuk booking studio impian Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Pilih Studio",
                  description: "Cari dan pilih studio sesuai kebutuhan Anda"
                },
                {
                  step: "02",
                  title: "Pilih Jadwal",
                  description: "Tentukan tanggal dan jam yang tersedia"
                },
                {
                  step: "03",
                  title: "Pembayaran",
                  description: "Bayar dengan metode pembayaran pilihan Anda"
                },
                {
                  step: "04",
                  title: "Selesai",
                  description: "Dapatkan konfirmasi dan nikmati studio"
                }
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="space-y-4">
                    <div className="text-6xl font-bold text-primary/20">{item.step}</div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-primary/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Siap Booking Studio Sekarang?
              </h2>
              <p className="text-lg opacity-90">
                Jangan tunggu lagi! Booking studio musik impian Anda hari ini dan mulai berkarya.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/studios">
                    Booking Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="bg-transparent border-white text-white hover:bg-white/10">
                  <Link href="/register">Daftar Gratis</Link>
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
