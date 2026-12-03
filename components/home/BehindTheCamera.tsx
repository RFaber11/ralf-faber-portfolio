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
          <p className={styles.introduction}>
            Ten years ago, I picked up a camera because I wanted to
            create images that felt different from everyday photographs.
          </p>

          <div className={styles.bodyText}>
            <p>
              What began as a way to share snapshots of my life with friends
              quickly turned into an obsession with light and composition.
              Inspired by other photographers, I started waking up at 4 a.m.
              for sunrise shoots and investing in my own lighting gear.
            </p>

            <p>
              Soon, requests for shoots and events started coming in, allowing
              me to upgrade my equipment. Everything changed when I lost my
              administrative job after mentioning I was looking for a new
              challenge.
            </p>
          </div>

          <p className={styles.closingText}>
            Photography instantly went from a side passion to my full-time
            livelihood. I hit the streets to offer introductory portrait
            sessions, building my network and experience from the ground up
            while diving deep into posing and fashion photography.
          </p>

          <div className={styles.portraitWrap}>
            <Image
              src="/images/about/Website-portret.jpg"
              alt="Portrait of Ralf Faber"
              width={1200}
              height={1500}
              sizes="(max-width: 900px) 45vw, 35vw"
              className={styles.portraitImage}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
