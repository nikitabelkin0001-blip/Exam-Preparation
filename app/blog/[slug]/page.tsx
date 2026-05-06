export default async function BlogPost({ params }) {
  const { slug } = await params;
  return (
    <div>
      <h1>Пост: {slug}</h1>
      <p>Эта страница сгенерирована автоматически на основе slug.</p>
    </div>
  );
}
