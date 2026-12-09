import FooterSocialLinks from "./FooterSocialsLinks";

export default function Footer() {
  return (
    <footer className="bg-black">
      <div className="max-w-[95rem] mx-auto px-6 py-8">
        <p className="text-white text-center text-sm mb-6">
          Your responses are completely anonymous. Thank you for helping us build something trustworthy.
        </p>
        <div className="flex justify-center">
          <FooterSocialLinks />
        </div>
      </div>
    </footer>
  );
}
