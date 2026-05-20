import { createServerFn } from "@tanstack/react-start";
import { getSupabaseClient, getServiceClient } from "./supabase";

// ========== CATEGORIES ==========

export const getCategories = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await getSupabaseClient().from("categories").select("*").order("name");
  if (error) throw error;
  return data;
});

export const getCategoryBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { data, error } = await getSupabaseClient()
      .from("categories")
      .select("*")
      .eq("slug", slug)
      .single();
    if (error) throw error;
    return data;
  });

type CategoryInput = { name: string; slug: string; description?: string; image_url?: string };

export const createCategory = createServerFn({ method: "POST" })
  .inputValidator((data: CategoryInput) => data)
  .handler(async ({ data: input }) => {
    const svc = getServiceClient();
    const { data, error } = await svc.from("categories").insert(input).select().single();
    if (error) throw error;
    return data;
  });

export const updateCategory = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string; values: Partial<CategoryInput> }) => data)
  .handler(async ({ data: { id, values } }) => {
    const svc = getServiceClient();
    const { data, error } = await svc.from("categories").update(values).eq("id", id).select().single();
    if (error) throw error;
    return data;
  });

export const deleteCategory = createServerFn({ method: "POST" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    const svc = getServiceClient();
    const { error } = await svc.from("categories").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  });

// ========== AUTHORS ==========

export const getAuthors = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await getSupabaseClient().from("authors").select("*").order("name");
  if (error) throw error;
  return data;
});

// ========== REVIEWS (public) ==========

export const getPublishedReviews = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await getSupabaseClient()
    .from("reviews")
    .select(`*, categories!inner(name, slug), authors!inner(name)`)
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false });
  if (error) throw error;
  return data;
});

export const getReviewBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { data, error } = await getSupabaseClient()
      .from("reviews")
      .select(
        `*, categories!inner(name, slug), authors!inner(name, photo_url, expertise, bio, twitter_handle, linkedin_handle), review_pros(text, sort_order), review_cons(text, sort_order), review_faqs(question, answer, sort_order)`,
      )
      .eq("slug", slug)
      .eq("status", "published")
      .single();
    if (error) throw error;
    return data;
  });

// ========== REVIEWS (admin) ==========

export const getAllReviews = createServerFn({ method: "GET" }).handler(async () => {
  const svc = getServiceClient();
  const { data, error } = await svc
    .from("reviews")
    .select(`*, categories(name, slug), authors(name)`)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data;
});

export const getReviewById = createServerFn({ method: "GET" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    const svc = getServiceClient();
    const { data, error } = await svc
      .from("reviews")
      .select(
        `*, categories(name, slug), authors(name, photo_url, expertise, bio, twitter_handle, linkedin_handle), review_pros(text, sort_order), review_cons(text, sort_order), review_faqs(question, answer, sort_order)`,
      )
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  });

type ReviewInsert = Record<string, unknown>;
type ReviewUpdate = Record<string, unknown>;

export const createReview = createServerFn({ method: "POST" })
  .inputValidator((data: ReviewInsert) => data)
  .handler(async ({ data: input }) => {
    const svc = getServiceClient();
    const { data, error } = await svc.from("reviews").insert(input).select().single();
    if (error) throw error;
    return data;
  });

export const updateReview = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string; values: ReviewUpdate }) => data)
  .handler(async ({ data: { id, values } }) => {
    const svc = getServiceClient();
    const { data, error } = await svc.from("reviews").update(values).eq("id", id).select().single();
    if (error) throw error;
    return data;
  });

export type FormOptionCategory = { id: string; name: string; slug: string };
export type FormOptionAuthor = { id: string; name: string };
export type FormOptions = { categories: FormOptionCategory[]; authors: FormOptionAuthor[] };

export const getFormOptions = createServerFn({ method: "GET" }).handler(async () => {
  const svc = getServiceClient();
  const [categories, authors] = await Promise.all([
    svc.from("categories").select("id, name, slug").order("name"),
    svc.from("authors").select("id, name").order("name"),
  ]);
  if (categories.error) throw categories.error;
  if (authors.error) throw authors.error;
  return {
    categories: categories.data ?? [],
    authors: authors.data ?? [],
  } as FormOptions;
});

export const deleteReview = createServerFn({ method: "POST" })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    const svc = getServiceClient();
    const { error } = await svc.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  });

type FullReviewPayload = {
  id?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  category_id: string;
  author_id: string;
  featured_image_url?: string;
  product_name?: string;
  affiliate_link?: string;
  cta_button_text?: string;
  price?: number | null;
  discount?: string;
  rating?: number | null;
  status?: "draft" | "published" | "scheduled" | "archived";
  published_at?: string | null;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  focus_keyword?: string;
  pros: string[];
  cons: string[];
  faqs: { question: string; answer: string }[];
};

export const saveFullReview = createServerFn({ method: "POST" })
  .inputValidator((data: FullReviewPayload) => data)
  .handler(async ({ data: input }) => {
    const svc = getServiceClient();

    const reviewRow = {
      title: input.title,
      slug: input.slug,
      excerpt: input.excerpt ?? null,
      content: input.content ?? null,
      category_id: input.category_id,
      author_id: input.author_id,
      featured_image_url: input.featured_image_url ?? null,
      product_name: input.product_name ?? null,
      affiliate_link: input.affiliate_link ?? null,
      cta_button_text: input.cta_button_text ?? "Check Latest Price",
      price: input.price ?? null,
      discount: input.discount ?? null,
      rating: input.rating ?? null,
      status: input.status ?? "draft",
      published_at:
        input.status === "published" && !input.published_at
          ? new Date().toISOString()
          : (input.published_at ?? null),
      meta_title: input.meta_title ?? null,
      meta_description: input.meta_description ?? null,
      canonical_url: input.canonical_url ?? null,
      focus_keyword: input.focus_keyword ?? null,
    };

    let reviewId: string;

    if (input.id) {
      const { data, error } = await svc
        .from("reviews")
        .update(reviewRow)
        .eq("id", input.id)
        .select()
        .single();
      if (error) throw error;
      reviewId = data.id;
    } else {
      const { data, error } = await svc.from("reviews").insert(reviewRow).select().single();
      if (error) throw error;
      reviewId = data.id;
    }

    // Replace pros
    const { error: delProsErr } = await svc.from("review_pros").delete().eq("review_id", reviewId);
    if (delProsErr) throw delProsErr;

    if (input.pros.length > 0) {
      const { error: insProsErr } = await svc.from("review_pros").insert(
        input.pros.map((text, idx) => ({
          review_id: reviewId,
          text,
          sort_order: idx,
        })),
      );
      if (insProsErr) throw insProsErr;
    }

    // Replace cons
    const { error: delConsErr } = await svc.from("review_cons").delete().eq("review_id", reviewId);
    if (delConsErr) throw delConsErr;

    if (input.cons.length > 0) {
      const { error: insConsErr } = await svc.from("review_cons").insert(
        input.cons.map((text, idx) => ({
          review_id: reviewId,
          text,
          sort_order: idx,
        })),
      );
      if (insConsErr) throw insConsErr;
    }

    // Replace FAQs
    const { error: delFaqsErr } = await svc.from("review_faqs").delete().eq("review_id", reviewId);
    if (delFaqsErr) throw delFaqsErr;

    if (input.faqs.length > 0) {
      const { error: insFaqsErr } = await svc.from("review_faqs").insert(
        input.faqs.map((f, idx) => ({
          review_id: reviewId,
          question: f.question,
          answer: f.answer,
          sort_order: idx,
        })),
      );
      if (insFaqsErr) throw insFaqsErr;
    }

    return { id: reviewId, success: true };
  });

// ========== SETTINGS ==========

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  const svc = getServiceClient();
  const { data, error } = await svc.from("settings").select("*");
  if (error) throw error;
  const map: Record<string, string> = {};
  for (const row of data) map[row.key] = row.value;
  return map;
});

export const updateSetting = createServerFn({ method: "POST" })
  .inputValidator((data: { key: string; value: unknown }) => data)
  .handler(async ({ data: { key, value } }) => {
    const svc = getServiceClient();
    const { error } = await svc.from("settings").upsert({ key, value: JSON.stringify(value) });
    if (error) throw error;
    return { success: true };
  });

// ========== MEDIA ==========

export const getMedia = createServerFn({ method: "GET" }).handler(async () => {
  const svc = getServiceClient();
  const { data, error } = await svc
    .from("media")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
});

export const uploadMedia = createServerFn({ method: "POST" })
  .inputValidator((d: unknown): FormData => {
    if (d instanceof FormData) return d;
    throw new Error("Expected FormData");
  })
  .handler(async ({ data: formData }: { data: FormData }) => {
    const file = formData.get("file") as File;
    if (!file) throw new Error("No file provided");

    const svc = getServiceClient();
    const bucket = "media";

    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await svc.storage.from(bucket).upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });
    if (uploadError) throw new Error(`Storage upload failed: ${uploadError.message}`);

    const { data: urlData } = svc.storage.from(bucket).getPublicUrl(fileName);

    const { data, error } = await svc
      .from("media")
      .insert({ name: file.name, url: urlData.publicUrl })
      .select()
      .single();
    if (error) throw new Error(`DB insert failed: ${error.message}`);

    return data;
  });

// ========== DASHBOARD METRICS ==========

export const getDashboardMetrics = createServerFn({ method: "GET" }).handler(async () => {
  const svc = getServiceClient();

  const [totalCount, publishedCount, draftCount, viewsResult, clicksResult, topReview] =
    await Promise.all([
      svc.from("reviews").select("*", { count: "exact", head: true }),
      svc.from("reviews").select("*", { count: "exact", head: true }).eq("status", "published"),
      svc.from("reviews").select("*", { count: "exact", head: true }).eq("status", "draft"),
      svc
        .from("reviews")
        .select("views")
        .order("views", { ascending: false })
        .limit(1)
        .maybeSingle(),
      svc
        .from("reviews")
        .select("affiliate_clicks")
        .order("affiliate_clicks", { ascending: false })
        .limit(1)
        .maybeSingle(),
      svc
        .from("reviews")
        .select("title, views")
        .order("views", { ascending: false })
        .limit(1)
        .maybeSingle(),
    ]);

  return {
    totalReviews: totalCount.count ?? 0,
    published: publishedCount.count ?? 0,
    drafts: draftCount.count ?? 0,
    categories:
      (await getSupabaseClient().from("categories").select("*", { count: "exact", head: true }))
        .count ?? 0,
    monthlyViews: viewsResult.data?.views ?? 0,
    affiliateClicks: clicksResult.data?.affiliate_clicks ?? 0,
    topReview: topReview.data?.title ?? "",
  };
});

// ========== AUTH ==========

export const signIn = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string }) => data)
  .handler(async ({ data: { email, password } }) => {
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  });

export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  const { error } = await getSupabaseClient().auth.signOut();
  if (error) throw error;
  return { success: true };
});

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await getSupabaseClient().auth.getSession();
  if (error) throw error;
  return data.session;
});

export const getProfile = createServerFn({ method: "GET" }).handler(async () => {
  const authResult = await getSupabaseClient().auth.getUser();
  if (!authResult.data?.user) return null;
  const user = authResult.data.user;
  const { data, error } = await getSupabaseClient()
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();
  if (error) throw error;
  return data;
});
