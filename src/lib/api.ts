import { notFound } from "next/navigation";
import { apiUrl } from "./api-url";

export async function fetchPublic<T>(path: string): Promise<T> {
  const res = await fetch(`${apiUrl()}${path}`, { cache: "no-store" });
  if (res.status === 404) {
    notFound();
  }
  const text = await res.text();
  if (!res.ok) {
    throw new Error(text || `Request failed (${res.status})`);
  }
  return JSON.parse(text) as T;
}

export type ApiPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  author: string;
  readTime: string;
  publishedAt: string;
};

export type ApiDoctor = {
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  languages: string[];
  education: string[];
  certifications: string[];
  experience: { years: string; title: string; org: string; details?: string }[];
  expertise: string[];
  interests: string[];
  memberships: string[];
};

export type ApiFaq = {
  question: string;
  answer: string;
};

export type ApiReview = {
  name: string;
  source: string;
  text: string;
  rating: number;
  createdAt: string;
};

export type ApiResult = {
  id: string;
  image: string;
  grafts: string;
  operationType: string;
};

export type ApiCase = {
  slug: string;
  name: string;
  image: string;
  grafts: string;
  date: string;
  body: string;
};

export type ApiPackage = {
  slug: string;
  name: string;
  price: string;
  accent: string;
  features: string[];
};
