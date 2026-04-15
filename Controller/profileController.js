export const profileController = (req, res) => {
    return res.status(200).json ({profile: req.session.user})
}