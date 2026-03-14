import SectionTitle from "../components/ui/SectionTitle";
import MotionFadeIn from "../components/ui/MotionFadeIn";
import Button from "../components/ui/Button";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const CTASection = () => {
  return (
    <section id="cta" className="py-20 px-6 w-full">
      <SectionTitle title="Let's Build Something Together" />

      <MotionFadeIn y={24}>
        <div className="max-w-3xl rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 via-gray-900/80 to-gray-900/40 p-8 shadow-accent">
          <p className="text-lightText/80 text-base leading-relaxed">
            I enjoy working on products where engineering quality and user
            experience both matter. If you're hiring for a junior or internship
            role and want someone who can move fast, learn quickly, and care
            about the details—I'd love to talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              href="mailto:lucasharrizon@gmail.com"
              icon={FiMail}
              className="w-full sm:w-auto"
            >
              Email Me
            </Button>
            <Button
              href="https://github.com/myusercloud"
              variant="outline"
              icon={FiGithub}
              className="w-full sm:w-auto"
            >
              GitHub
            </Button>
            <Button
              href="https://linkedin.com/in/harrizon-lucas"
              variant="outline"
              icon={FiLinkedin}
              className="w-full sm:w-auto"
            >
              LinkedIn
            </Button>
          </div>
        </div>
      </MotionFadeIn>
    </section>
  );
};

export default CTASection;

