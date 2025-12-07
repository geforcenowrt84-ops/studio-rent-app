import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StudioCard } from "@/components/studios/StudioCard";
import { studiosApi } from "@/lib/api";

export default async function StudiosPage() {
  const { data: studios } = await studiosApi.getAll({ limit: 100 });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Semua Studio</h1>
            <p className="text-muted-foreground">
              Temukan studio musik yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {studios.map((studio) => (
              <StudioCard key={studio.id} studio={studio} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
