const slugMaker = async (req, res, next) => {
  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");
  };

  const baseSlug = slugify(req.body.title);

  req.body.slug = baseSlug;

  next();
};


module.exports = slugMaker