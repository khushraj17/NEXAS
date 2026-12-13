
import {
  Code2,
  Brain,
  FileText,
  Lightbulb
} from "lucide-react";

const suggestions = [
  {
    icon: Code2,
    title: "Write code",
    description: "Build and debug applications"
  },
  {
    icon: Brain,
    title: "Learn something",
    description: "Explore complex concepts"
  },
  {
    icon: FileText,
    title: "Analyze documents",
    description: "Understand your files"
  },
  {
    icon: Lightbulb,
    title: "Brainstorm ideas",
    description: "Explore new possibilities"
  }
];

function WelcomeScreen() {
  return (
    <section className="text-center space-y-10">

      <div className="space-y-3">
        <p className="text-[#D4FF24] text-xs tracking-[0.3em] uppercase">
          Your intelligent workspace
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Think. Create.{" "}
          <span className="text-[#D4FF24]">
            Execute.
          </span>
        </h1>

        <p className="text-neutral-500">
          What would you like to work on today?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">

        {suggestions.map(({ icon: Icon, title, description }) => (
          <button
            key={title}
            className="glass-panel p-5 rounded-2xl hover:bg-white/5 transition text-left"
          >
            <Icon
              size={20}
              className="text-[#D4FF24] mb-4"
            />

            <h3 className="text-sm font-medium mb-1">
              {title}
            </h3>

            <p className="text-xs text-neutral-500">
              {description}
            </p>
          </button>
        ))}

      </div>

    </section>
  );
}

export default WelcomeScreen;
