import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  logo: {
    width: '2rem',
  },
});

const LogoIcon = () => {
  const classes = useStyles();

  return (
    <img src="/redhat.png" className={classes.logo} />
  );
};

export default LogoIcon;
