async function getRecipes() {
  const slug = process.env.COSMIC_BUCKET_SLUG;
  const readKey = process.env.COSMIC_READ_KEY;
  const api = process.env.COSMIC_API_URL || 'https://api.cosmic-staging.com/v3';
  if (!slug || !readKey) return { recipes: [], error: 'Missing Cosmic credentials' };

  const params = new URLSearchParams({
    query: JSON.stringify({ type: 'recipes' }),
    read_key: readKey,
    props: 'title,slug,metadata',
    limit: '20',
  });
  const response = await fetch(`${api}/buckets/${slug}/objects?${params}`, { cache: 'no-store' });
  if (!response.ok) return { recipes: [], error: `Cosmic returned ${response.status}` };
  const data = await response.json();
  return { recipes: data.objects || [], error: null };
}

export default async function Page() {
  const { recipes, error } = await getRecipes();

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px' }}>
      <p style={{ letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: 12, color: '#8a5a12' }}>
        Recipe Box
      </p>
      <h1 style={{ fontSize: 48, margin: '8px 0 24px' }}>Recipes</h1>
      {error ? <p>{error}</p> : null}
      {!error && recipes.length === 0 ? <p>No recipes yet.</p> : null}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {recipes.map((recipe) => (
          <li key={recipe.slug} style={{ borderTop: '1px solid #e2d6c2', padding: '18px 0' }}>
            <h2 style={{ margin: '0 0 6px' }}>{recipe.title}</h2>
            <p style={{ margin: 0, color: '#5c6570' }}>
              {recipe.metadata?.minutes ? `${recipe.metadata.minutes} minutes` : 'Time not set'}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
