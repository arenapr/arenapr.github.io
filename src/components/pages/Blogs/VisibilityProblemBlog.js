import '../../../App.css'
import VisibilityProblemBlogComponents from '../../VisibilityProblemBlogComponents'
import Footer from '../../Footer';

function VisibilityProblemBlog() {
  // <!-- Google tag (gtag.js) -->
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-V4JVPM4E8R');
  
  window.scrollTo(0, 0);
  return (
    <>
      <VisibilityProblemBlogComponents />
      <Footer />
    </>
  )
}

export default VisibilityProblemBlog