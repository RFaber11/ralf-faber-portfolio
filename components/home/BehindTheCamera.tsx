"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import styles from "./BehindTheCamera.module.css";

export default function BehindTheCamera() {
  return (
    <Section id="about" className={styles.section}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Behind the Camera</p>

          <h2>
            Light, atmosphere
            <span>and human presence.</span>
          </h2>
        </div>

        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.introduction}>
              Ten years ago, I picked up a camera because I wanted to
              create images that felt different from everyday photographs.
            </p>

            <p>
              Today, my work focuses on contemporary portrait photography
              shaped by natural light, thoughtful composition and a calm
              approach to direction.
            </p>

            <p>
              Based in the Netherlands and available for portrait, fashion
              and commercial commissions.
            </p>
          </div>

          <div className={styles.portraitWrap}>
            <Image
              src="/images/about/Website-portret.jpg"
              alt="Portrait of Ralf Faber"
              width={1200}
              height={1500}
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.portraitImage}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
