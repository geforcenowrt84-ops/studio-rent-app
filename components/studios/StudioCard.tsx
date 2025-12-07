import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Studio } from "@/types";
import { formatCurrency } from "@/lib/utils/formatters";

interface StudioCardProps {
  studio: Studio;
}

export function StudioCard({ studio }: StudioCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-video">
        <Image
          src={studio.images[0]}
          alt={studio.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-lg">{studio.name}</CardTitle>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          {studio.location.city}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{studio.rating}</span>
          <span className="text-sm text-muted-foreground">
            ({studio.reviewCount} reviews)
          </span>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {studio.facilities.slice(0, 3).map((facility) => (
            <Badge key={facility.id} variant="secondary" className="text-xs">
              {facility.name}
            </Badge>
          ))}
          {studio.facilities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{studio.facilities.length - 3} more
            </Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-sm text-muted-foreground">Mulai dari</span>
            <p className="text-xl font-bold text-primary">
              {formatCurrency(studio.pricePerHour)}
              <span className="text-sm font-normal text-muted-foreground">/jam</span>
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-4 h-4" />
            <span>{studio.capacity} orang</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" className="flex-1" asChild>
          <Link href={`/studios/${studio.id}`}>
            Lihat Detail
          </Link>
        </Button>
        <Button className="flex-1" asChild>
          <Link href={`/booking/${studio.id}`}>
            Booking
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
