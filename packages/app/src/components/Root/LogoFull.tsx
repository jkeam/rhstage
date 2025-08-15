import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  logo: {
    width: '7rem',
  },
});
const LogoFull = () => {
  const classes = useStyles();

  return (
    <img src="/redhat.png" className={classes.logo} />
  );
};

export default LogoFull;
