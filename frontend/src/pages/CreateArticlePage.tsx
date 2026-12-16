import { SectionTitle } from "../components/ui/SectionTitle";
import { AddArticleForm } from "@/components/ui/AddArticleForm";

export const CreateArticlePage = () => {
  return (
    <section>
      <SectionTitle title="Create an article" />
      <AddArticleForm />
    </section>
  );
};
