import SurveyForm from "@/components/SurveyForm";
import SurveySlideshowBg from "@/components/SurveySlideshowBg";

export default function SurveyPage() {
  return (
    <div className="relative min-h-screen">
      <SurveySlideshowBg />
      <div className="relative z-20">
        <main className="max-w-3xl w-full mx-auto px-4 py-8">
          <SurveyForm />
        </main>
      </div>
    </div>
  );
}
