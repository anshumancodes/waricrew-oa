"use client";
import * as React from "react";
import ResponsiveGrid from "./ResponsiveGrid";
import SkeletonCard from "./SkeletonCard";
const COURSES_URL =
  "https://syncsphere-hiv6.onrender.com/assignment/course-data";

const COUNTRY_URL =
  "https://syncsphere-hiv6.onrender.com/assignment/country-code";

type Course = {
  courseName: string;
  courseCode: string;
  description: string;
  mainCategory: string;
  shortCourse: string;
  courseType: string;
  pricePaise: number;
  priceUsdCents: number;
  mangoId: string;
  refundable: boolean;
};

type Country = "IN" | "US";

type Props = {
  accentColor?: string;
  cardRadius?: number;
};

export default function CourseSection({
  accentColor = "#7C3AED",
  cardRadius = 20,
}: Props) {
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [country, setCountry] = React.useState<Country | null>(null);

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState("");
  const [sort, setSort] = React.useState<"default" | "low" | "high">("default");

  const loadData = React.useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      
      const [courseResult, countryResult] = await Promise.allSettled([
        fetch(COURSES_URL),
        fetch(COUNTRY_URL),
      ]);


      if (courseResult.status === "rejected") {
        throw new Error("Unable to connect to the courses API.");
      }

      if (!courseResult.value.ok) {
        throw new Error(`Courses API returned ${courseResult.value.status}.`);
      }

      const courseData = await courseResult.value.json();

      if (!Array.isArray(courseData)) {
        throw new Error("The courses API returned invalid data.");
      }

      setCourses(courseData);


      if (countryResult.status === "fulfilled") {
        if (countryResult.value.ok) {
          const countryData = await countryResult.value.json();

          if (
            countryData?.country_code === "IN" ||
            countryData?.country_code === "US"
          ) {
            setCountry(countryData.country_code);
          } else {
            setCountry(null);
          }
        } else {
          setCountry(null);
        }
      } else {
        setCountry(null);
      }
    } catch (err) {
      setCourses([]);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading courses.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);



  const filteredCourses = React.useMemo(() => {
    let result = [...courses];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (course) =>
          course.courseName.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.mainCategory.toLowerCase().includes(query) ||
          course.shortCourse.toLowerCase().includes(query),
      );
    }

    if (sort === "low") {
      result.sort((a, b) => {
        const priceA = country === "US" ? a.priceUsdCents : a.pricePaise;

        const priceB = country === "US" ? b.priceUsdCents : b.pricePaise;

        return priceA - priceB;
      });
    }

    if (sort === "high") {
      result.sort((a, b) => {
        const priceA = country === "US" ? a.priceUsdCents : a.pricePaise;

        const priceB = country === "US" ? b.priceUsdCents : b.pricePaise;

        return priceB - priceA;
      });
    }

    return result;
  }, [courses, search, sort, country]);



  const formatPrice = (course: Course) => {
    

    if (country === "IN") {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(course.pricePaise / 100);
    }

    if (country === "US") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
      }).format(course.priceUsdCents / 100);
    }

    // Country endpoint failed.
    // Don't guess the currency.
    return "Price unavailable";
  };

  if (loading) {
    return (
      <section style={styles.section}>
        <div style={styles.header}>
          <div>
            <div style={styles.eyebrow}>SKILLPATH</div>
            <h2 style={styles.heading}>Explore courses</h2>
          </div>
        </div>

        <ResponsiveGrid>
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} radius={cardRadius} />
          ))}
        </ResponsiveGrid>
      </section>
    );
  }

 

  if (error) {
    return (
      <section style={styles.section}>
        <div style={styles.header}>
          <div>
            <div style={styles.eyebrow}>SKILLPATH</div>
            <h2 style={styles.heading}>Explore courses</h2>
          </div>
        </div>

        <ResponsiveGrid>
          <div
            style={{
              ...styles.errorBox,
              gridColumn: "1 / -1",
            }}
          >
            <div style={styles.errorIcon}>!</div>

            <h3 style={styles.errorTitle}>Couldn't load courses</h3>

            <p style={styles.errorText}>
              The course service isn't responding right now.
            </p>

            <button
              onClick={loadData}
              style={{
                ...styles.retryButton,
                background: accentColor,
                borderRadius: cardRadius,
              }}
            >
              Try again
            </button>
          </div>
        </ResponsiveGrid>
      </section>
    );
  }

 
  if (courses.length === 0) {
    return (
      <section style={styles.section}>
        <div style={styles.header}>
          <div>
            <div style={styles.eyebrow}>SKILLPATH</div>
            <h2 style={styles.heading}>Explore courses</h2>
          </div>
        </div>

        <ResponsiveGrid>
          <div
            style={{
              ...styles.emptyBox,
              gridColumn: "1 / -1",
            }}
          >
            <h3 style={styles.emptyTitle}>No courses available</h3>

            <p style={styles.emptyText}>
              There aren't any courses available right now.
            </p>

            <button
              onClick={loadData}
              style={{
                ...styles.retryButton,
                background: accentColor,
                borderRadius: cardRadius,
              }}
            >
              Refresh
            </button>
          </div>
        </ResponsiveGrid>
      </section>
    );
  }



  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <div>
          <div
            style={{
              ...styles.eyebrow,
              color: accentColor,
            }}
          >
            SKILLPATH
          </div>

          <h2 style={styles.heading}>Learn something useful.</h2>

          <p style={styles.subheading}>
            Practical courses built for people who want to actually do the work.
          </p>
        </div>

        <div style={styles.controls}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            style={{
              ...styles.search,
              borderRadius: cardRadius,
            }}
          />

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "default" | "low" | "high")
            }
            style={{
              ...styles.select,
              borderRadius: cardRadius,
            }}
          >
            <option value="default">Sort</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div style={styles.emptySearch}>
          <h3 style={styles.emptyTitle}>No matching courses</h3>

          <p style={styles.emptyText}>Try searching for something else.</p>
        </div>
      ) : (
        <ResponsiveGrid>
          {filteredCourses.map((course) => (
            <article
              key={course.courseCode}
              className="skillpath-card"
              style={{
                ...styles.card,
                borderRadius: cardRadius,
              }}
            >
              <div style={styles.cardTop}>
                <span
                  style={{
                    ...styles.category,
                    color: accentColor,
                  }}
                >
                  {course.mainCategory}
                </span>

                {course.refundable && (
                  <span style={styles.refundable}>Refundable</span>
                )}
              </div>

              <div>
                <h3 style={styles.courseName}>{course.courseName}</h3>

                <p style={styles.description}>{course.description}</p>
              </div>

              <div style={styles.cardBottom}>
                <div>
                  <div style={styles.price}>{formatPrice(course)}</div>

                  <div style={styles.type}>{course.courseType}</div>
                </div>

                <div
                  style={{
                    ...styles.arrow,
                    color: accentColor,
                  }}
                >
                  →
                </div>
              </div>
            </article>
          ))}
        </ResponsiveGrid>
      )}
    </section>
  );
}


const styles: Record<string, React.CSSProperties> = {
  section: {
    width: "100%",
    boxSizing: "border-box",
    padding: "90px 5vw 110px",
    background: "#FFFDF7",
    color: "#171717",
    fontFamily:
      '"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive, sans-serif',
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 40,
    marginBottom: 55,
    flexWrap: "wrap",
  },

  eyebrow: {
    display: "inline-block",
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: "0.08em",
    marginBottom: 16,
    padding: "7px 12px",
    background: "#FFD229",
    border: "2px solid #171717",
    borderRadius: 999,
    transform: "rotate(-2deg)",
    boxShadow: "3px 3px 0 #171717",
  },

  heading: {
    margin: 0,
    maxWidth: 700,
    fontSize: "clamp(42px, 6vw, 76px)",
    lineHeight: 0.94,
    letterSpacing: "-0.055em",
    fontWeight: 900,
  },

  subheading: {
    margin: "20px 0 0",
    maxWidth: 560,
    color: "#555555",
    fontSize: 18,
    lineHeight: 1.5,
    fontWeight: 500,
  },

  controls: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },

  search: {
    width: 220,
    height: 48,
    boxSizing: "border-box",
    padding: "0 16px",
    border: "2px solid #171717",
    outline: "none",
    background: "#FFFFFF",
    color: "#171717",
    fontFamily: "inherit",
    fontSize: 14,
    boxShadow: "3px 3px 0 #171717",
  },

  select: {
    height: 48,
    padding: "0 14px",
    border: "2px solid #171717",
    outline: "none",
    background: "#FFFFFF",
    color: "#171717",
    fontFamily: "inherit",
    fontSize: 14,
    cursor: "pointer",
    boxShadow: "3px 3px 0 #171717",
  },

  card: {
    minHeight: 330,
    boxSizing: "border-box",
    padding: 28,
    border: "2.5px solid #171717",
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "6px 6px 0 #171717",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    minHeight: 30,
  },

  category: {
    fontSize: 12,
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#171717",
    background: "#FFD229",
    border: "2px solid #171717",
    padding: "6px 10px",
    borderRadius: 999,
  },

  refundable: {
    fontSize: 11,
    fontWeight: 900,
    padding: "6px 9px",
    border: "2px solid #171717",
    borderRadius: 999,
    background: "#B8F36B",
    color: "#171717",
    whiteSpace: "nowrap",
    transform: "rotate(3deg)",
  },

  courseName: {
    margin: "38px 0 10px",
    fontSize: "clamp(24px, 2.5vw, 31px)",
    lineHeight: 1,
    letterSpacing: "-0.04em",
    fontWeight: 900,
  },

  description: {
    margin: 0,
    color: "#555555",
    fontSize: 15,
    lineHeight: 1.5,
    fontWeight: 500,

    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },

  cardBottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 15,
    marginTop: 42,
    paddingTop: 20,
    borderTop: "2px solid #171717",
  },

  price: {
    fontSize: "clamp(26px, 3vw, 34px)",
    lineHeight: 1,
    fontWeight: 900,
    letterSpacing: "-0.05em",
  },

  type: {
    marginTop: 7,
    fontSize: 11,
    color: "#666666",
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  },

  arrow: {
    width: 44,
    height: 44,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #171717",
    background: "#FFD229",
    color: "#171717",
    fontSize: 23,
    fontWeight: 900,
    boxShadow: "3px 3px 0 #171717",
    transform: "rotate(-4deg)",
  },

  errorBox: {
    minHeight: 380,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    border: "2.5px solid #171717",
    padding: 40,
    background: "#FFFFFF",
    boxShadow: "7px 7px 0 #171717",
    transform: "rotate(-0.5deg)",
  },

  errorIcon: {
    width: 48,
    height: 48,
    border: "2px solid #171717",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#FF6B6B",
    color: "#171717",
    fontWeight: 900,
    fontSize: 22,
    marginBottom: 22,
    boxShadow: "3px 3px 0 #171717",
  },

  errorTitle: {
    margin: 0,
    fontSize: 28,
    letterSpacing: "-0.035em",
    fontWeight: 900,
  },

  errorText: {
    margin: "10px 0 26px",
    color: "#666666",
    fontSize: 15,
  },

  retryButton: {
    border: "2px solid #171717",
    color: "#171717",
    background: "#FFD229",
    padding: "13px 20px",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 900,
    cursor: "pointer",
    boxShadow: "4px 4px 0 #171717",
  },

  emptyBox: {
    minHeight: 380,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    border: "2.5px solid #171717",
    background: "#FFFFFF",
    boxShadow: "7px 7px 0 #171717",
  },

  emptySearch: {
    padding: "100px 20px",
    textAlign: "center",
  },

  emptyTitle: {
    margin: 0,
    fontSize: 28,
    letterSpacing: "-0.035em",
    fontWeight: 900,
  },

  emptyText: {
    margin: "10px 0 26px",
    color: "#666666",
    fontSize: 15,
  },


};
