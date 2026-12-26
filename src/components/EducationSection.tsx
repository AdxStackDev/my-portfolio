import { education } from "@/lib/data";
import TimelineItem from "./TimelineItem";
import MotionWrapper from "./MotionWrapper";
import { GraduationCap, Building2, MapPin, Calendar } from "lucide-react";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-12 bg-gradient-to-b from-muted/10 to-background"
    >
      <div className="container max-w-4xl mx-auto px-6 md:px-4">
        <MotionWrapper>
          <h2 className="text-2xl font-bold mb-8 text-center md:text-left flex items-center justify-center md:justify-start gap-2">
            <GraduationCap className="h-6 w-6 text-purple-500" />
            Education
          </h2>
        </MotionWrapper>

        <div className="mb-8">
          {education.map((edu, index) => (
            <TimelineItem
              key={edu.institution}
              title={
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-purple-500 flex-shrink-0" />
                  <span>{edu.degree}</span>
                </div>
              }
              subtitle={
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-muted-foreground/60" />
                  <span>{edu.institution}</span>
                </div>
              }
              date={edu.period ? (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground/60" />
                  <span>{edu.period}</span>
                </div>
              ) : ""}
              isLast={index === education.length - 1}
              index={index}
            >
              {(edu.location || edu.affiliation) && (
                <div className="text-sm text-muted-foreground space-y-0.5">
                  {edu.location && (
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </p>
                  )}
                  {edu.affiliation && (
                    <p className="text-xs text-muted-foreground/70 italic">
                      {edu.affiliation}
                    </p>
                  )}
                </div>
              )}
            </TimelineItem>
          ))}
        </div>
      </div>
    </section>
  );
}
