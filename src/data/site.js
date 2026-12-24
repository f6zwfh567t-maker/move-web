import { CarFront, Bike, Users } from 'lucide-react'

export const services = [
  { id: 'car', name: 'MOVE CAR', subtitle: 'Confort individuel', description: 'Une voiture avec chauffeur pour vos déplacements personnels, professionnels ou vos sorties.', icon: CarFront, points: ['Un trajet rien que pour vous', 'Un prix annoncé avant confirmation', 'Un déplacement confortable'] },
  { id: 'moto', name: 'MOVE MOTO', subtitle: 'Rapide et pratique', description: 'Une solution agile pour traverser la ville et gagner du temps dans vos déplacements.', icon: Bike, points: ['Pratique pour les trajets urbains', 'Mise en relation avec un conducteur', 'Suivi des informations de course'] },
  { id: 'share', name: 'MOVE SHARE', subtitle: 'Économique et collectif', description: 'Partagez une voiture avec des passagers allant dans une direction compatible et réduisez le coût du trajet.', icon: Users, points: ['Coût partagé entre passagers', 'Confort d’un trajet en voiture', 'Une mobilité plus accessible'] },
]
export const steps = [
  { n: '01', title: 'Indiquez votre trajet', text: 'Renseignez votre point de départ et votre destination dans l’application MOVE.' },
  { n: '02', title: 'Choisissez votre service', text: 'Sélectionnez CAR, MOTO ou SHARE selon votre besoin et votre budget.' },
  { n: '03', title: 'Confirmez votre course', text: 'Vérifiez le récapitulatif et confirmez votre demande.' },
  { n: '04', title: 'Bougez sereinement', text: 'Retrouvez les informations de votre conducteur et effectuez votre trajet.' },
]