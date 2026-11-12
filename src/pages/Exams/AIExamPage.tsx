import { useState } from "react";
import { useNavigate } from "react-router";
import AIPracticeGenerator from "./AIPracticeGenerator";
import CreditTopupModal from "./CreditTopupModal";
import type { IGeneratedMcqSet } from "@/redux/features/exam/exam.types";
import { useGetMyWalletQuery } from "@/redux/features/credit/credit.api";
import PublicPageBanner from "@/components/layout/PublicPageBanner";

export default function AIExamPage() {
  const navigate = useNavigate();
  const { data: walletRes } = useGetMyWalletQuery();
  const credits = walletRes?.data?.balance ?? 0;
  const [isCreditModalOpen, setIsCreditModalOpen] = useState(false);

  const handleStartExam = (mcqSet: IGeneratedMcqSet) => {
    navigate(`/exams/session/${mcqSet.id}`, { state: { mcqSet } });
  };

  return (
    <div>
      {/* Shared public page banner */}
      <PublicPageBanner title="Discover Exams" />

      <div className="py-6 max-w-[1256px] mx-auto px-4 md:px-6 space-y-6">
        {/* Main Generator Component */}
        <AIPracticeGenerator
          currentCredits={credits}
          onDeductCredits={() => {}}
          onOpenCreditModal={() => setIsCreditModalOpen(true)}
          onStartExam={handleStartExam}
          onOpenResultModal={(setId) => navigate(`/exams/result/${setId}`)}
        />

        {/* Credits Top-up Modal */}
        <CreditTopupModal
          isOpen={isCreditModalOpen}
          onClose={() => setIsCreditModalOpen(false)}
          onBuyCredits={() => {}}
        />
      </div>
    </div>
  );
}
