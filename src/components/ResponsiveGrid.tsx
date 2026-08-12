export default function ResponsiveGrid({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
    .skillpath-course-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
        width: 100%;
    }

    @media (max-width: 900px) {
        .skillpath-course-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 600px) {
        .skillpath-course-grid {
            grid-template-columns: 1fr;
        }
    }

    .skillpath-card {
        transform: rotate(-0.8deg);
    }

    .skillpath-card:nth-child(2) {
        transform: rotate(0.7deg);
    }

    .skillpath-card:nth-child(3) {
        transform: rotate(-0.4deg);
    }

    .skillpath-card:nth-child(4) {
        transform: rotate(0.6deg);
    }

    .skillpath-card:nth-child(5) {
        transform: rotate(-0.5deg);
    }

    .skillpath-card:nth-child(6) {
        transform: rotate(0.8deg);
    }

    .skillpath-card:hover {
        transform: translateY(-6px) rotate(0deg);
        box-shadow: 9px 9px 0 #171717;
    }

    @media (max-width: 600px) {
        .skillpath-card,
        .skillpath-card:nth-child(2),
        .skillpath-card:nth-child(3),
        .skillpath-card:nth-child(4),
        .skillpath-card:nth-child(5),
        .skillpath-card:nth-child(6) {
            transform: rotate(0deg);
        }
    }
`}</style>

      <div className="skillpath-course-grid">{children}</div>
    </>
  );
}