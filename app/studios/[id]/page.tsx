import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Users, Clock } from "lucide-react";
import { studiosApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils/formatters";
import { notFound } from "next/navigation";

export default async function StudioDetailPage({ params }: { params: { id: string } }) {
  let studio;
  try {
    studio = await studiosApi.getById(params.id);
  } catch (error) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container max-w-7xl mx-auto">
          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src={studio.images[0]} alt={studio.name} fill className="object-cover" priority />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {studio.images.slice(1, 4).map((image, idx) => (
                <div key={idx} className="relative aspect-video rounded-lg overflow-hidden">
                  <Image src={image} alt={studio.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">{studio.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {studio.location.city}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">{studio.rating}</span>
                    <span>({studio.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    Max {studio.capacity} orang
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="text-2xl font-semibold mb-4">Deskripsi</h2>
                <p className="text-muted-foreground leading-relaxed">{studio.description}</p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Fasilitas</h2>
                <div className="flex flex-wrap gap-2">
                  {studio.facilities.map((facility) => (
                    <Badge key={facility.id} variant="secondary">{facility.name}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Equipment</h2>
                <div className="grid gap-3">
                  {studio.equipment.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                        </div>
                        <Badge variant="outline">{item.quantity}x</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Harga mulai dari</p>
                    <p className="text-3xl font-bold text-primary">
                      {formatCurrency(studio.pricePerHour)}
                      <span className="text-base font-normal text-muted-foreground">/jam</span>
                    </p>
                  </div>
                  <Separator />
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{studio.availability.openTime} - {studio.availability.closeTime}</span>
                    </div>
                  </div>
                  <Button className="w-full" size="lg" asChild>
                    <Link href={`/booking/${studio.id}`}>Booking Sekarang</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
