"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import SectionIntro from "@/components/ui/SectionIntro";

type BlogPost = {
  id: string;
  image: string;
  badge: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
};

const blogPosts: BlogPost[] = [
  {
    id: "what-is-smm-panel",
    image: "/images/blogs/blog-1.png",
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    href: "#blog",
  },
  {
    id: "tiktok-smm-panel-thailand",
    image: "/images/blogs/blog-2.png",
    badge: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    href: "#blog",
  },
  {
    id: "facebook-smm-panel-bangladesh",
    image: "/images/blogs/blog-3.png",
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    href: "#blog",
  },
];

export default function OurBlogs() {
  return (
    <section
      aria-labelledby="our-blogs-title"
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:py-[75px]"
      id="blog"
    >
      <Container className="flex flex-col items-center gap-10 sm:gap-[60px]">
        <SectionIntro
          description={
            <>
              This section addresses frequently asked questions to help you
              better understand our services,{" "}
              <br className="hidden md:inline" />
              timelines, and how we deliver consistent, high-quality results.
            </>
          }
          label="Our Blogs"
          title={
            <>
              Recently Posted <span className="text-[#FF8A3D]">Blog</span>
            </>
          }
          titleId="our-blogs-title"
        />

        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:gap-[31px]">
          {blogPosts.map((post, index) => (
            <motion.li
              className="group min-w-0"
              initial={{ opacity: 0, y: 24 }}
              key={post.id}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <article className="flex h-full flex-col gap-6">
                {/* Thumbnail + Category Badge */}
                <a
                  className="blog-image-frame relative block aspect-[446/326] w-full overflow-hidden rounded-[20px] bg-[#09090B]"
                  href={post.href}
                >
                  <Image
                    alt={post.title}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 446px"
                    src={post.image}
                  />
                  <span className="absolute bottom-6 right-5 z-20 inline-flex items-center justify-center rounded-[24px] bg-[#F7F2F2] px-3 py-1 font-sans text-[12px] font-medium leading-[1.5] text-[#FF8A3D]">
                    {post.badge}
                  </span>
                </a>

                {/* Copy & Read More */}
                <div className="flex flex-1 flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                      <time className="font-sans text-[14px] font-medium leading-normal text-[#FF8A3D]">
                        {post.date}
                      </time>
                      <h3 className="font-sans text-[20px] font-semibold leading-[1.5] text-[#F7F2F2] transition-colors duration-200 group-hover:text-[#FF8A3D]">
                        <a href={post.href}>{post.title}</a>
                      </h3>
                    </div>
                    <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
                      {post.excerpt}
                    </p>
                  </div>

                  <a
                    className="inline-flex w-fit items-center gap-2 font-sans text-[16px] font-semibold leading-[1.5] text-[#FF8A3D] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF8A3D]"
                    href={post.href}
                  >
                    <span>Read More</span>
                    <Image
                      alt=""
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      height={16}
                      src="/icons/arrow-up-right-orange.svg"
                      width={16}
                    />
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

        <GradientLink href="#blog" rightIcon="/icons/arrow-up-right.svg">
          View Our All Blog Post
        </GradientLink>
      </Container>
    </section>
  );
}
